import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { GalleryItemModel } from "@/models/GalleryItem";
import { deleteCloudinaryAsset } from "@/lib/cloudinary";
import { DEFAULT_GALLERY } from "@/lib/defaults";

export async function GET() {
  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json({ items: DEFAULT_GALLERY, dbConnected: false });
  }
  const docs = await GalleryItemModel.find({})
    .sort({ order: 1, createdAt: -1 })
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
  const created = await GalleryItemModel.create({
    title: body.title,
    category: body.category,
    mediaType: body.mediaType || "image",
    mediaUrl: body.mediaUrl,
    thumbnailUrl: body.thumbnailUrl || "",
    cloudinaryPublicId: body.cloudinaryPublicId || "",
    caption: body.caption || "",
    location: body.location || "",
    isInstagramFeatured: Boolean(body.isInstagramFeatured),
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
    return NextResponse.json({ error: "Gallery ID required" }, { status: 400 });
  }
  const doc = await GalleryItemModel.findByIdAndDelete(id).lean();
  if (doc?.cloudinaryPublicId) {
    await deleteCloudinaryAsset(
      doc.cloudinaryPublicId,
      doc.mediaType === "video" ? "video" : "image"
    );
  }
  return NextResponse.json({ ok: true });
}
