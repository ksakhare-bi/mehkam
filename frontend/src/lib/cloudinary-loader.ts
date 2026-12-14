import type { ImageLoaderProps } from "next/image";

/**
 * Custom Next.js Image loader that delegates Cloudinary image resizing and
 * format negotiation (f_auto, q_auto) directly to Cloudinary's edge CDN,
 * avoiding double-proxying through /_next/image.
 */
export default function cloudinaryLoader({
  src,
  width,
  quality,
}: ImageLoaderProps): string {
  if (src.includes("res.cloudinary.com") && src.includes("/image/upload/")) {
    const q = quality ? `q_${quality}` : "q_auto";
    const transform = `f_auto,${q},w_${width},c_limit`;
    return src.replace("/image/upload/", `/image/upload/${transform}/`);
  }

  return src;
}
