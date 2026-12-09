import mongoose, { Schema, type InferSchemaType } from "mongoose";

export const GALLERY_CATEGORIES = [
  "Weddings",
  "Corporate Events",
  "Festivals",
  "Private Celebrations",
  "Fragrance Installations",
] as const;

const GalleryItemSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: GALLERY_CATEGORIES,
      required: true,
    },
    mediaType: {
      type: String,
      enum: ["image", "video"],
      default: "image",
    },
    mediaUrl: { type: String, required: true },
    thumbnailUrl: { type: String, default: "" },
    cloudinaryPublicId: { type: String, default: "" },
    caption: { type: String, default: "" },
    location: { type: String, default: "" },
    isInstagramFeatured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export type GalleryItemDoc = InferSchemaType<typeof GalleryItemSchema> & {
  _id: string;
};

export const GalleryItemModel =
  mongoose.models.GalleryItem ||
  mongoose.model("GalleryItem", GalleryItemSchema);
