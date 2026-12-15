import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { EnquiryModel } from "@/models/Enquiry";
import { sendEnquiryNotification } from "@/lib/email";

const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required"),
  mobile: z.string().trim().min(7, "Valid mobile number is required"),
  email: z.string().trim().email("Valid email address is required"),
  eventType: z.string().trim().optional().default(""),
  eventDate: z.string().trim().optional().default(""),
  eventLocation: z.string().trim().min(2, "Event location is required"),
  serviceRequired: z.string().trim().min(2, "Service selection is required"),
  message: z
    .string()
    .trim()
    .max(500, "Message must be 500 characters or less.")
    .optional()
    .default(""),
  website: z.string().optional().default(""),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message || "Invalid enquiry details";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({ ok: true, id: "accepted" }, { status: 201 });
    }

    const { website: _honeypot, ...rawEnquiryData } = parsed.data;
    void _honeypot;
    const enquiryData = {
      ...rawEnquiryData,
      eventType: rawEnquiryData.eventType || rawEnquiryData.serviceRequired,
    };

    const conn = await connectDB();
    let savedId = "local-preview";

    if (conn) {
      const created = await EnquiryModel.create(enquiryData);
      savedId = String(created._id);
    }

    await sendEnquiryNotification(enquiryData);
    return NextResponse.json({ ok: true, id: savedId }, { status: 201 });
  } catch (error) {
    console.error("Enquiry submission error:", error);
    return NextResponse.json(
      { error: "Unable to process enquiry right now." },
      { status: 500 }
    );
  }
}
