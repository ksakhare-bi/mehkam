import mongoose, { Schema, type InferSchemaType } from "mongoose";

export const FRAGRANCE_FAMILIES = [
  "Floral",
  "Woody",
  "Oriental",
  "Fresh",
  "Sweet",
] as const;

const FragranceSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    family: {
      type: String,
      enum: FRAGRANCE_FAMILIES,
      required: true,
    },
    scentProfile: { type: String, required: true },
    topNotes: { type: String, default: "" },
    middleNotes: { type: String, default: "" },
    baseNotes: { type: String, default: "" },
    eventApplications: { type: [String], default: [] },
    imageUrl: { type: String, default: "" },
    cloudinaryPublicId: { type: String, default: "" },
    isFeatured: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export type FragranceDoc = InferSchemaType<typeof FragranceSchema> & {
  _id: string;
};

export const FragranceModel =
  mongoose.models.Fragrance || mongoose.model("Fragrance", FragranceSchema);
