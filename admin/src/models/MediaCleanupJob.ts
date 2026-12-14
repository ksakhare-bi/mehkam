import mongoose, { Schema, type InferSchemaType } from "mongoose";

export const CLEANUP_STATUSES = [
  "pending",
  "processing",
  "done",
  "failed",
] as const;

const MediaCleanupJobSchema = new Schema(
  {
    publicId: { type: String, required: true, trim: true, index: true },
    resourceType: {
      type: String,
      enum: ["image", "video"],
      default: "image",
    },
    status: {
      type: String,
      enum: CLEANUP_STATUSES,
      default: "pending",
      index: true,
    },
    attempts: { type: Number, default: 0 },
    lastError: { type: String, default: "" },
    nextRunAt: { type: Date, default: () => new Date(), index: true },
  },
  { timestamps: true }
);

export type MediaCleanupJobDoc = InferSchemaType<
  typeof MediaCleanupJobSchema
> & {
  _id: mongoose.Types.ObjectId;
};

export const MediaCleanupJobModel =
  mongoose.models.MediaCleanupJob ||
  mongoose.model("MediaCleanupJob", MediaCleanupJobSchema);
