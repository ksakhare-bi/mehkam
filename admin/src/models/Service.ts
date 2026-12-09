import mongoose, { Schema, type InferSchemaType } from "mongoose";

const ServiceSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    numberLabel: { type: String, required: true, default: "SERVICE 01" },
    title: { type: String, required: true, trim: true },
    shortDescription: { type: String, required: true },
    fullDescription: { type: String, required: true },
    highlights: { type: [String], default: [] },
    imageUrl: { type: String, required: true },
    cloudinaryPublicId: { type: String, default: "" },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export type ServiceDoc = InferSchemaType<typeof ServiceSchema> & { _id: string };

export const ServiceModel =
  mongoose.models.Service || mongoose.model("Service", ServiceSchema);
