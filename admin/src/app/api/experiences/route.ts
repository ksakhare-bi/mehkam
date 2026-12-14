import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { enqueueCloudinaryCleanup } from "@/lib/media-cleanup-queue";
import { syncCollectionOrder } from "@/lib/order-helpers";
import { ExperienceModel } from "@/models/Experience";
import { DEFAULT_EXPERIENCES } from "@/lib/defaults";

export async function GET() {
  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json({
      items: DEFAULT_EXPERIENCES,
      dbConnected: false,
    });
  }
  const docs = await ExperienceModel.find({}).sort({ order: 1, createdAt: 1 }).lean();
  return NextResponse.json({
    items: docs.length
      ? docs.map((d) => ({ ...d, id: String(d._id) }))
      : DEFAULT_EXPERIENCES,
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
  if (String(body.description || "").length > 200) {
    return NextResponse.json(
      { error: "Description must be 200 characters or less." },
      { status: 400 }
    );
  }
  const slug =
    body.slug ||
    String(body.title || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  const nextOrder =
    body.order !== undefined && body.order !== ""
      ? Number(body.order)
      : (await ExperienceModel.countDocuments()) + 1;

  const created = await ExperienceModel.create({
    slug,
    title: body.title,
    description: body.description,
    suitableEvents: Array.isArray(body.suitableEvents)
      ? body.suitableEvents
      : String(body.suitableEvents || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
    selectionApproach: body.selectionApproach || "",
    imageUrl: body.imageUrl,
    cloudinaryPublicId: body.cloudinaryPublicId || "",
    order: nextOrder,
    isActive: body.isActive !== false,
  });

  const items = await syncCollectionOrder(
    ExperienceModel,
    String(created._id),
    body.order !== undefined && body.order !== "" ? Number(body.order) : undefined
  );
  const item =
    items.find((i) => i.id === String(created._id)) || {
      ...created.toObject(),
      id: String(created._id),
    };

  return NextResponse.json({ item, items }, { status: 201 });
}

export async function PATCH(request: Request) {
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
      { error: "Experience ID required" },
      { status: 400 }
    );
  }
  if (
    body.description !== undefined &&
    String(body.description).length > 200
  ) {
    return NextResponse.json(
      { error: "Description must be 200 characters or less." },
      { status: 400 }
    );
  }
  const updated = await ExperienceModel.findByIdAndUpdate(
    body.id,
    {
      ...(body.title !== undefined ? { title: body.title } : {}),
      ...(body.description !== undefined
        ? { description: body.description }
        : {}),
      ...(body.suitableEvents !== undefined
        ? {
            suitableEvents: Array.isArray(body.suitableEvents)
              ? body.suitableEvents
              : String(body.suitableEvents)
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean),
          }
        : {}),
      ...(body.selectionApproach !== undefined
        ? { selectionApproach: body.selectionApproach }
        : {}),
      ...(body.imageUrl !== undefined ? { imageUrl: body.imageUrl } : {}),
      ...(body.order !== undefined ? { order: Number(body.order) } : {}),
    },
    { new: true }
  ).lean();

  if (!updated) {
    return NextResponse.json(
      { error: "Experience not found" },
      { status: 404 }
    );
  }
  const items = await syncCollectionOrder(
    ExperienceModel,
    String(updated._id),
    body.order !== undefined ? Number(body.order) : undefined
  );
  const item =
    items.find((i) => i.id === String(updated._id)) || {
      ...updated,
      id: String(updated._id),
    };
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
  const id = new URL(request.url).searchParams.get("id");
  if (!id) {
    return NextResponse.json(
      { error: "Experience ID required" },
      { status: 400 }
    );
  }
  const deleted = (await ExperienceModel.findByIdAndDelete(id).lean()) as {
    cloudinaryPublicId?: string;
    imageUrl?: string;
  } | null;
  if (deleted) {
    await enqueueCloudinaryCleanup({
      publicId: deleted.cloudinaryPublicId,
      imageUrl: deleted.imageUrl,
    });
  }
  const items = await syncCollectionOrder(ExperienceModel);
  return NextResponse.json({ ok: true, items });
}
