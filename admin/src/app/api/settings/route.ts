import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { SiteSettingsModel } from "@/models/SiteSettings";
import { DEFAULT_SITE_CONTACT } from "@/lib/defaults";

const ALLOWED_FIELDS = [
  "brandName",
  "tagline",
  "phone",
  "whatsappNumber",
  "email",
  "instagramHandle",
  "instagramUrl",
  "businessAddress",
  "serviceLocations",
  "heroVideoUrl",
  "heroImageUrl",
  "essenceImageUrl",
  "aboutHeroUrl",
  "servicesHeroUrl",
  "experiencesHeroUrl",
  "whyHeroUrl",
  "contactHeroUrl",
] as const;

export async function GET() {
  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json({
      settings: DEFAULT_SITE_CONTACT,
      dbConnected: false,
    });
  }
  const doc = await SiteSettingsModel.findOne({ key: "primary" }).lean();
  return NextResponse.json({
    settings: doc || DEFAULT_SITE_CONTACT,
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
  const body = (await request.json()) as Record<string, unknown>;
  const patch: Record<string, unknown> = { key: "primary" };
  for (const field of ALLOWED_FIELDS) {
    if (body[field] !== undefined) {
      patch[field] = body[field] ?? "";
    }
  }

  const updated = await SiteSettingsModel.findOneAndUpdate(
    { key: "primary" },
    { $set: patch },
    { upsert: true, new: true }
  ).lean();
  return NextResponse.json({ settings: updated });
}
