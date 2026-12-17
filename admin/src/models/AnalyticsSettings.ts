import mongoose, { Schema, type InferSchemaType } from "mongoose";

const AnalyticsSettingsSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "primary" },
    measurementId: { type: String, default: "" },
    propertyId: { type: String, default: "" },
    clientEmail: { type: String, default: "" },
    encryptedPrivateKey: { type: String, default: "" },
  },
  { timestamps: true }
);

export type AnalyticsSettingsDoc = InferSchemaType<
  typeof AnalyticsSettingsSchema
> & {
  _id?: string;
};

export const AnalyticsSettingsModel =
  mongoose.models.AnalyticsSettings ||
  mongoose.model("AnalyticsSettings", AnalyticsSettingsSchema);
