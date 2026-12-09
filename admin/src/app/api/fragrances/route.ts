import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { FragranceModel } from "@/models/Fragrance";
import { DEFAULT_FRAGRANCES } from "@/lib/defaults";

export async function GET() {
  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json({ items: DEFAULT_FRAGRANCES, dbConnected: false });
  }
  const docs = await FragranceModel.find({})
    .sort({ order: 1, createdAt: 1 })
    .lean();
  return NextResponse.json({
    items: docs.map((d) => ({ ...d, id: String(d._id) })),
    dbConnected: true,
  });
}

export async function POST(request: Request) {
  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json(
      { error: "MongoDB is not connected." },
      { status: 503 }
    );
  }
  const body = await request.json();
  const slug =
    body.slug ||
    String(body.name || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  const created = await FragranceModel.create({
    name: body.name,
    slug,
    family: body.family,
    scentProfile: body.scentProfile,
    topNotes: body.topNotes || "",
    middleNotes: body.middleNotes || "",
    baseNotes: body.baseNotes || "",
    eventApplications: Array.isArray(body.eventApplications)
      ? body.eventApplications
      : String(body.eventApplications || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
    imageUrl: body.imageUrl || "",
    cloudinaryPublicId: body.cloudinaryPublicId || "",
    isFeatured: body.isFeatured !== false,
    order: Number(body.order || 0),
  });
  return NextResponse.json(
    { item: { ...created.toObject(), id: String(created._id) } },
    { status: 201 }
  );
}

export async function DELETE(request: Request) {
  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json(
      { error: "MongoDB is not connected." },
      { status: 503 }
    );
  }
  const id = new URL(request.url).searchParams.get("id");
  if (!id) {
    return NextResponse.json(
      { error: "Fragrance ID required" },
      { status: 400 }
    );
  }
  await FragranceModel.findByIdAndDelete(id);
  return NextResponse.json({ ok: true });
}
