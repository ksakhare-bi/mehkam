import mongoose, { Schema, type InferSchemaType } from "mongoose";

const GalleryVideoSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    cloudinaryPublicId: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export type GalleryVideoDoc = InferSchemaType<typeof GalleryVideoSchema> & {
  _id: string;
};

export const GalleryVideoModel =
  mongoose.models.GalleryVideo ||
  mongoose.model("GalleryVideo", GalleryVideoSchema);
