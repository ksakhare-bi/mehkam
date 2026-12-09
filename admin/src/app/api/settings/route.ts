import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { SiteSettingsModel } from "@/models/SiteSettings";
import { DEFAULT_SITE_CONTACT } from "@/lib/defaults";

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
  const body = await request.json();
  const updated = await SiteSettingsModel.findOneAndUpdate(
    { key: "primary" },
    {
      key: "primary",
      brandName: body.brandName,
      tagline: body.tagline,
      phone: body.phone,
      whatsappNumber: body.whatsappNumber,
      email: body.email,
      instagramHandle: body.instagramHandle,
      instagramUrl: body.instagramUrl,
      businessAddress: body.businessAddress,
      serviceLocations: body.serviceLocations,
    },
    { upsert: true, new: true }
  ).lean();
  return NextResponse.json({ settings: updated });
}
