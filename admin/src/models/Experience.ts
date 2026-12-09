import mongoose, { Schema, type InferSchemaType } from "mongoose";

const ExperienceSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    suitableEvents: { type: [String], default: [] },
    selectionApproach: { type: String, required: true },
    imageUrl: { type: String, required: true },
    cloudinaryPublicId: { type: String, default: "" },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export type ExperienceDoc = InferSchemaType<typeof ExperienceSchema> & {
  _id: string;
};

export const ExperienceModel =
  mongoose.models.Experience || mongoose.model("Experience", ExperienceSchema);
