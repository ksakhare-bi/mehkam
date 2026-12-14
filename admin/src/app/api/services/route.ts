import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { enqueueCloudinaryCleanup } from "@/lib/media-cleanup-queue";
import { syncCollectionOrder } from "@/lib/order-helpers";
import { ServiceModel } from "@/models/Service";
import { DEFAULT_SERVICES } from "@/lib/defaults";

export async function GET() {
  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json({ items: DEFAULT_SERVICES, dbConnected: false });
  }
  const docs = await ServiceModel.find({}).sort({ order: 1, createdAt: 1 }).lean();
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
  if (String(body.shortDescription || "").length > 140) {
    return NextResponse.json(
      { error: "Short description must be 140 characters or less." },
      { status: 400 }
    );
  }
  if (String(body.fullDescription || "").length > 380) {
    return NextResponse.json(
      { error: "Full description must be 380 characters or less." },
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
      : (await ServiceModel.countDocuments()) + 1;

  const created = await ServiceModel.create({
    slug,
    numberLabel: body.numberLabel || `SERVICE ${String(nextOrder).padStart(2, "0")}`,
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
    order: nextOrder,
    isActive: body.isActive !== false,
  });
  const items = await syncCollectionOrder(
    ServiceModel,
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
    return NextResponse.json({ error: "Service ID required" }, { status: 400 });
  }
  if (
    body.shortDescription !== undefined &&
    String(body.shortDescription).length > 140
  ) {
    return NextResponse.json(
      { error: "Short description must be 140 characters or less." },
      { status: 400 }
    );
  }
  if (
    body.fullDescription !== undefined &&
    String(body.fullDescription).length > 380
  ) {
    return NextResponse.json(
      { error: "Full description must be 380 characters or less." },
      { status: 400 }
    );
  }
  const updated = await ServiceModel.findByIdAndUpdate(
    body.id,
    {
      ...(body.numberLabel !== undefined ? { numberLabel: body.numberLabel } : {}),
      ...(body.title !== undefined ? { title: body.title } : {}),
      ...(body.shortDescription !== undefined
        ? { shortDescription: body.shortDescription }
        : {}),
      ...(body.fullDescription !== undefined
        ? { fullDescription: body.fullDescription }
        : {}),
      ...(body.highlights !== undefined
        ? {
            highlights: Array.isArray(body.highlights)
              ? body.highlights
              : String(body.highlights)
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean),
          }
        : {}),
      ...(body.imageUrl !== undefined ? { imageUrl: body.imageUrl } : {}),
      ...(body.order !== undefined ? { order: Number(body.order) } : {}),
    },
    { new: true }
  ).lean();

  if (!updated) {
    return NextResponse.json({ error: "Service not found" }, { status: 404 });
  }
  const items = await syncCollectionOrder(
    ServiceModel,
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
    return NextResponse.json({ error: "Service ID required" }, { status: 400 });
  }
  const deleted = (await ServiceModel.findByIdAndDelete(id).lean()) as {
    cloudinaryPublicId?: string;
    imageUrl?: string;
  } | null;
  if (deleted) {
    await enqueueCloudinaryCleanup({
      publicId: deleted.cloudinaryPublicId,
      imageUrl: deleted.imageUrl,
    });
  }
  const items = await syncCollectionOrder(ServiceModel);
  return NextResponse.json({ ok: true, items });
}
