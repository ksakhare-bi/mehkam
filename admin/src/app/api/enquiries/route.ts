import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { ENQUIRY_STATUSES, EnquiryModel } from "@/models/Enquiry";

export async function GET(request: Request) {
  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json({
      items: [],
      total: 0,
      page: 1,
      limit: 15,
      totalPages: 1,
      dbConnected: false,
    });
  }

  const { searchParams } = new URL(request.url);
  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const limit = Math.min(
    100,
    Math.max(1, Number(searchParams.get("limit")) || 15)
  );
  const statusParam = searchParams.get("status") || "all";

  const filter: Record<string, unknown> = {};
  if (
    statusParam !== "all" &&
    ENQUIRY_STATUSES.includes(statusParam as (typeof ENQUIRY_STATUSES)[number])
  ) {
    filter.status = statusParam;
  }

  const skip = (page - 1) * limit;
  const [total, docs] = await Promise.all([
    EnquiryModel.countDocuments(filter),
    EnquiryModel.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
  ]);

  return NextResponse.json({
    items: docs.map((d) => ({ ...d, id: String(d._id) })),
    total,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(total / limit)),
    dbConnected: true,
  });
}

export async function PATCH(request: Request) {
  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json(
      { error: "MongoDB is not connected." },
      { status: 503 }
    );
  }
  const { id, status, notes } = (await request.json()) as {
    id?: string;
    status?: string;
    notes?: string;
  };
  if (!id) {
    return NextResponse.json({ error: "Enquiry ID required" }, { status: 400 });
  }
  const update: Record<string, unknown> = {};
  if (
    status &&
    ENQUIRY_STATUSES.includes(status as (typeof ENQUIRY_STATUSES)[number])
  ) {
    update.status = status;
  }
  if (typeof notes === "string") update.notes = notes;
  const updated = await EnquiryModel.findByIdAndUpdate(id, update, {
    new: true,
  }).lean();
  return NextResponse.json({
    item: updated ? { ...updated, id: String(updated._id) } : null,
  });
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
    return NextResponse.json({ error: "Enquiry ID required" }, { status: 400 });
  }
  await EnquiryModel.findByIdAndDelete(id);
  return NextResponse.json({ ok: true });
}
