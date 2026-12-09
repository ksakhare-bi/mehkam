import mongoose, { Schema, type InferSchemaType } from "mongoose";

export const ENQUIRY_STATUSES = [
  "new",
  "contacted",
  "booked",
  "archived",
] as const;

const EnquirySchema = new Schema(
  {
    fullName: { type: String, required: true, trim: true },
    mobile: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    eventType: { type: String, required: true, trim: true },
    eventDate: { type: String, default: "" },
    eventLocation: { type: String, required: true, trim: true },
    serviceRequired: { type: String, required: true, trim: true },
    message: { type: String, default: "" },
    status: {
      type: String,
      enum: ENQUIRY_STATUSES,
      default: "new",
    },
    notes: { type: String, default: "" },
  },
  { timestamps: true }
);

export type EnquiryDoc = InferSchemaType<typeof EnquirySchema> & {
  _id: string;
  createdAt: Date;
  updatedAt: Date;
};

export const EnquiryModel =
  mongoose.models.Enquiry || mongoose.model("Enquiry", EnquirySchema);
