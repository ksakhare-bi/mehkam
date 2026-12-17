import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { AnalyticsSettingsModel } from "@/models/AnalyticsSettings";

function getEncryptionKey(): Buffer {
  const secret =
    process.env.ANALYTICS_ENCRYPTION_KEY ||
    process.env.AUTH_SECRET ||
    "dev-fallback-secret-change-in-production-32chars";
  return crypto.createHash("sha256").update(secret).digest();
}

function encryptPem(plain: string): string {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", getEncryptionKey(), iv);
  const enc = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString("base64")}:${tag.toString("base64")}:${enc.toString("base64")}`;
}

function formatResponse(doc: {
  measurementId?: string;
  propertyId?: string;
  clientEmail?: string;
  encryptedPrivateKey?: string;
} | null) {
  const measurementId = doc?.measurementId || "";
  const propertyId = doc?.propertyId || "";
  const clientEmail = doc?.clientEmail || "";
  const hasPrivateKey = Boolean(doc?.encryptedPrivateKey);
  const configured = Boolean(propertyId && clientEmail && hasPrivateKey);
  return {
    configured,
    measurementId,
    propertyId,
    clientEmail,
    hasPrivateKey,
  };
}

export async function GET() {
  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json({
      ...formatResponse(null),
      dbConnected: false,
    });
  }
  const doc = await AnalyticsSettingsModel.findOne({ key: "primary" }).lean();
  return NextResponse.json({
    ...formatResponse(
      doc as {
        measurementId?: string;
        propertyId?: string;
        clientEmail?: string;
        encryptedPrivateKey?: string;
      } | null
    ),
    dbConnected: true,
  });
}

export async function PUT(request: Request) {
  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json(
      { error: "MongoDB is not connected." },
      { status: 503 }
    );
  }
  const body = await request.json();
  const existing = await AnalyticsSettingsModel.findOne({ key: "primary" }).lean() as {
    encryptedPrivateKey?: string;
  } | null;

  const measurementId = String(body.measurementId ?? "").trim();
  const propertyId = String(body.propertyId ?? "").trim();
  const clientEmail = String(body.clientEmail ?? "").trim();
  const rawPrivateKey =
    typeof body.privateKey === "string" ? body.privateKey.trim() : "";

  if (!propertyId || !clientEmail) {
    return NextResponse.json(
      { error: "Property ID and Service Account Client Email are required." },
      { status: 400 }
    );
  }

  const encryptedPrivateKey = rawPrivateKey
    ? encryptPem(rawPrivateKey)
    : existing?.encryptedPrivateKey || "";

  if (!encryptedPrivateKey) {
    return NextResponse.json(
      { error: "Service Account Private Key is required." },
      { status: 400 }
    );
  }

  const updated = await AnalyticsSettingsModel.findOneAndUpdate(
    { key: "primary" },
    {
      key: "primary",
      measurementId,
      propertyId,
      clientEmail,
      encryptedPrivateKey,
    },
    { upsert: true, new: true }
  ).lean();

  return NextResponse.json(
    formatResponse(
      updated as {
        measurementId?: string;
        propertyId?: string;
        clientEmail?: string;
        encryptedPrivateKey?: string;
      } | null
    )
  );
}

export async function DELETE() {
  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json(
      { error: "MongoDB is not connected." },
      { status: 503 }
    );
  }
  await AnalyticsSettingsModel.deleteOne({ key: "primary" });
  return NextResponse.json(formatResponse(null));
}
