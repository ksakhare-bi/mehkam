import type { ImageLoaderProps } from "next/image";
import mediaManifest from "./cloudinary-media.json";

const MEDIA_MAP = mediaManifest as Record<
  string,
  { url: string; publicId: string }
>;

/**
 * Custom Next.js Image loader that resolves local `/images/...` paths to
 * Cloudinary when present in `cloudinary-media.json` and delegates resizing
 * and format negotiation (f_auto, q_auto) directly to Cloudinary's edge CDN.
 */
export default function cloudinaryLoader({
  src,
  width,
  quality,
}: ImageLoaderProps): string {
  const resolved = src.startsWith("/") ? MEDIA_MAP[src]?.url || src : src;

  if (
    resolved.includes("res.cloudinary.com") &&
    resolved.includes("/image/upload/")
  ) {
    const q = quality ? `q_${quality}` : "q_auto";
    const transform = `f_auto,${q},w_${width},c_limit`;
    return resolved.replace("/image/upload/", `/image/upload/${transform}/`);
  }

  return resolved;
}
