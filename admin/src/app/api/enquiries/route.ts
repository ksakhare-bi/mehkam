import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { ENQUIRY_STATUSES, EnquiryModel } from "@/models/Enquiry";

export async function GET() {
  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json({ items: [], dbConnected: false });
  }
  const docs = await EnquiryModel.find({}).sort({ createdAt: -1 }).lean();
  return NextResponse.json({
    items: docs.map((d) => ({ ...d, id: String(d._id) })),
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
