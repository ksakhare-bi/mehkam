import { after } from "next/server";
import { deleteCloudinaryAsset, isCloudinaryConfigured } from "@/lib/cloudinary";
import { connectDB } from "@/lib/db";
import { ExperienceModel } from "@/models/Experience";
import { FragranceModel } from "@/models/Fragrance";
import { MediaCleanupJobModel } from "@/models/MediaCleanupJob";
import { ServiceModel } from "@/models/Service";
import { SiteSettingsModel } from "@/models/SiteSettings";

/**
 * Extracts a Cloudinary public_id from a standard res.cloudinary.com URL.
 * Example:
 *   https://res.cloudinary.com/demo/image/upload/v12345/mehkam-luxe/services/a.jpg
 *   -> "mehkam-luxe/services/a"
 */
export function extractCloudinaryPublicId(url?: string): string {
  if (!url || !url.includes("res.cloudinary.com")) return "";
  const match = url.match(/\/(?:image|video)\/upload\/(?:v\d+\/)?(.+?)(?:\.[^.?#]+)?(?:[?#].*)?$/);
  return match?.[1] ? decodeURIComponent(match[1]) : "";
}

async function isPublicIdStillReferenced(publicId: string): Promise<boolean> {
  const escaped = publicId.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const urlRegex = new RegExp(`/${escaped}(\\.[^/?#]+)?([?#].*)?$`);

  const [svc, frag, exp, settings] = await Promise.all([
    ServiceModel.exists({
      $or: [{ cloudinaryPublicId: publicId }, { imageUrl: urlRegex }],
    }),
    FragranceModel.exists({
      $or: [{ cloudinaryPublicId: publicId }, { imageUrl: urlRegex }],
    }),
    ExperienceModel.exists({
      $or: [{ cloudinaryPublicId: publicId }, { imageUrl: urlRegex }],
    }),
    SiteSettingsModel.exists({
      $or: [
        { heroVideoUrl: urlRegex },
        { heroImageUrl: urlRegex },
        { essenceImageUrl: urlRegex },
        { aboutHeroUrl: urlRegex },
        { servicesHeroUrl: urlRegex },
        { experiencesHeroUrl: urlRegex },
        { whyHeroUrl: urlRegex },
        { contactHeroUrl: urlRegex },
      ],
    }),
  ]);

  return Boolean(svc || frag || exp || settings);
}

/**
 * Processes pending Cloudinary cleanup jobs in the background.
 */
export async function processMediaCleanupQueue(maxBatch = 10): Promise<void> {
  if (!isCloudinaryConfigured()) return;
  const conn = await connectDB();
  if (!conn) return;

  for (let i = 0; i < maxBatch; i++) {
    const now = new Date();
    const job = await MediaCleanupJobModel.findOneAndUpdate(
      {
        status: { $in: ["pending", "failed"] },
        attempts: { $lt: 3 },
        nextRunAt: { $lte: now },
      },
      {
        $set: { status: "processing" },
        $inc: { attempts: 1 },
      },
      { sort: { createdAt: 1 }, new: true }
    );

    if (!job) break;

    try {
      const stillUsed = await isPublicIdStillReferenced(job.publicId);
      if (!stillUsed) {
        await deleteCloudinaryAsset(
          job.publicId,
          job.resourceType === "video" ? "video" : "image"
        );
      }
      await MediaCleanupJobModel.findByIdAndUpdate(job._id, {
        $set: { status: "done", lastError: "" },
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      const backoffMs = Math.pow(2, job.attempts) * 30_000;
      await MediaCleanupJobModel.findByIdAndUpdate(job._id, {
        $set: {
          status: "failed",
          lastError: message,
          nextRunAt: new Date(Date.now() + backoffMs),
        },
      });
    }
  }
}

/**
 * Enqueues a Cloudinary asset for asynchronous cleanup and schedules
 * background processing via Next.js `after()` so the HTTP response is never blocked.
 */
export async function enqueueCloudinaryCleanup(params: {
  publicId?: string;
  imageUrl?: string;
  resourceType?: "image" | "video";
}): Promise<void> {
  if (!isCloudinaryConfigured()) return;
  const resolvedId =
    params.publicId?.trim() || extractCloudinaryPublicId(params.imageUrl);
  if (!resolvedId) return;

  await MediaCleanupJobModel.create({
    publicId: resolvedId,
    resourceType: params.resourceType ?? "image",
    status: "pending",
    nextRunAt: new Date(),
  });

  after(async () => {
    await processMediaCleanupQueue();
  });
}
