import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { enqueueCloudinaryCleanup } from "@/lib/media-cleanup-queue";
import { syncCollectionOrder } from "@/lib/order-helpers";
import { GalleryVideoModel } from "@/models/GalleryVideo";
import { DEFAULT_GALLERY_VIDEOS } from "@/lib/defaults";

export async function GET() {
  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json({
      items: DEFAULT_GALLERY_VIDEOS,
      dbConnected: false,
    });
  }
  const docs = await GalleryVideoModel.find({})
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
  const title = String(body.title || "").trim();
  const url = String(body.url || "").trim();
  if (!title || !url) {
    return NextResponse.json(
      { error: "Title and video URL are required." },
      { status: 400 }
    );
  }

  const order =
    body.order !== undefined
      ? Number(body.order)
      : (await GalleryVideoModel.countDocuments()) + 1;

  const created = await GalleryVideoModel.create({
    title,
    url,
    cloudinaryPublicId: String(body.cloudinaryPublicId || "").trim(),
    order,
  });

  const items = await syncCollectionOrder(
    GalleryVideoModel,
    String(created._id),
    order
  );
  const item = items.find((i) => i.id === String(created._id)) || {
    ...created.toObject(),
    id: String(created._id),
  };
  return NextResponse.json({ item, items }, { status: 201 });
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
  if (!body.id) {
    return NextResponse.json(
      { error: "Video ID required" },
      { status: 400 }
    );
  }

  const existing = (await GalleryVideoModel.findById(body.id).lean()) as {
    cloudinaryPublicId?: string;
    url?: string;
  } | null;
  if (!existing) {
    return NextResponse.json({ error: "Video not found" }, { status: 404 });
  }

  const updated = await GalleryVideoModel.findByIdAndUpdate(
    body.id,
    {
      ...(body.title !== undefined ? { title: String(body.title).trim() } : {}),
      ...(body.url !== undefined ? { url: String(body.url).trim() } : {}),
      ...(body.cloudinaryPublicId !== undefined
        ? { cloudinaryPublicId: String(body.cloudinaryPublicId).trim() }
        : {}),
      ...(body.order !== undefined ? { order: Number(body.order) } : {}),
    },
    { new: true }
  ).lean();

  if (
    body.url !== undefined &&
    existing.url &&
    existing.url !== body.url &&
    existing.cloudinaryPublicId
  ) {
    enqueueCloudinaryCleanup({
      publicId: existing.cloudinaryPublicId,
      resourceType: "video",
    });
  }

  const items = await syncCollectionOrder(
    GalleryVideoModel,
    String((updated as { _id: unknown })._id),
    body.order !== undefined ? Number(body.order) : undefined
  );
  const item = items.find(
    (i) => i.id === String((updated as { _id: unknown })._id)
  );
  return NextResponse.json({ item, items });
}

export async function DELETE(request: Request) {
  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json(
      { error: "MongoDB is not connected." },
      { status: 503 }
    );
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json(
      { error: "Video ID required" },
      { status: 400 }
    );
  }

  const deleted = (await GalleryVideoModel.findByIdAndDelete(id).lean()) as {
    cloudinaryPublicId?: string;
    url?: string;
  } | null;
  if (deleted) {
    enqueueCloudinaryCleanup({
      publicId: deleted.cloudinaryPublicId,
      imageUrl: deleted.url,
      resourceType: "video",
    });
  }

  const items = await syncCollectionOrder(GalleryVideoModel);
  return NextResponse.json({ deleted: true, items });
}
