import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { ServiceModel } from "@/models/Service";
import { DEFAULT_SERVICES } from "@/lib/defaults";

export async function GET() {
  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json({ items: DEFAULT_SERVICES, dbConnected: false });
  }
  const docs = await ServiceModel.find({}).sort({ order: 1 }).lean();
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
    String(body.title || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  const created = await ServiceModel.create({
    slug,
    numberLabel: body.numberLabel || "SERVICE",
    title: body.title,
    shortDescription: body.shortDescription,
    fullDescription: body.fullDescription || body.shortDescription,
    highlights: Array.isArray(body.highlights)
      ? body.highlights
      : String(body.highlights || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
    imageUrl: body.imageUrl,
    cloudinaryPublicId: body.cloudinaryPublicId || "",
    order: Number(body.order || 0),
    isActive: body.isActive !== false,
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
    return NextResponse.json({ error: "Service ID required" }, { status: 400 });
  }
  await ServiceModel.findByIdAndDelete(id);
  return NextResponse.json({ ok: true });
}
