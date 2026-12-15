import mongoose, { Schema, type InferSchemaType } from "mongoose";

const SiteSettingsSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "primary" },
    brandName: { type: String, default: "MEHKAM LUXE" },
    tagline: {
      type: String,
      default: "Where Royal Traditions Meet the Art of Fragrance.",
    },
    phone: { type: String, default: "+91 78030 59021" },
    whatsappNumber: { type: String, default: "917803059021" },
    email: { type: String, default: "Mehkam.luxe@gmail.com" },
    instagramHandle: { type: String, default: "@mehkam.luxe" },
    instagramUrl: {
      type: String,
      default: "https://www.instagram.com/mehkam.luxe?cnvx=b24xbWk3NHBldWN3",
    },
    businessAddress: {
      type: String,
      default: "111, Devraj Complex, Opp. Sapna Sangeeta, Indore, India 452001",
    },
    serviceLocations: {
      type: String,
      default: "Indore | Pan India",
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
