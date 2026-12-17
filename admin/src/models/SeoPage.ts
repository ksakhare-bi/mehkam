import mongoose, { Schema, type InferSchemaType } from "mongoose";

const SeoPageSchema = new Schema(
  {
    pageKey: {
      type: String,
      required: true,
      unique: true,
      enum: ["home", "services", "about", "experiences", "why", "contact"],
    },
    pageName: { type: String, required: true },
    path: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    ogTitle: { type: String, required: true },
    ogDescription: { type: String, required: true },
    ogImage: { type: String, required: true },
    keywords: { type: [String], default: [] },
  },
  { timestamps: true }
);

export type SeoPageDoc = InferSchemaType<typeof SeoPageSchema> & {
  _id?: string;
};

export const SeoPageModel =
  mongoose.models.SeoPage || mongoose.model("SeoPage", SeoPageSchema);
