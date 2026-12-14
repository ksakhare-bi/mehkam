import mongoose, { Schema, type InferSchemaType } from "mongoose";

const SiteSettingsSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "primary" },
    brandName: { type: String, default: "MEHKAM LUXE" },
    tagline: {
      type: String,
      default: "Where Royal Traditions Meet the Art of Fragrance.",
    },
    phone: { type: String, default: "+91 98200 00000" },
    whatsappNumber: { type: String, default: "919820000000" },
    email: { type: String, default: "hello@mehkamluxe.com" },
    instagramHandle: { type: String, default: "@mehkamluxe" },
    instagramUrl: { type: String, default: "https://instagram.com/mehkamluxe" },
    businessAddress: { type: String, default: "Jaipur & Mumbai, India" },
    serviceLocations: {
      type: String,
      default:
        "Udaipur, Jaipur, Jodhpur, Delhi NCR, Mumbai, Goa & Destination Venues Across India",
    },
    heroVideoUrl: { type: String, default: "" },
    heroImageUrl: { type: String, default: "" },
    essenceImageUrl: { type: String, default: "" },
    aboutHeroUrl: { type: String, default: "" },
    servicesHeroUrl: { type: String, default: "" },
    experiencesHeroUrl: { type: String, default: "" },
    whyHeroUrl: { type: String, default: "" },
    contactHeroUrl: { type: String, default: "" },
  },
  { timestamps: true }
);

export type SiteSettingsDoc = InferSchemaType<typeof SiteSettingsSchema> & {
  _id: string;
};

export const SiteSettingsModel =
  mongoose.models.SiteSettings ||
  mongoose.model("SiteSettings", SiteSettingsSchema);
