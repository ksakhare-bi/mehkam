import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://mehkamluxe.com";

export const SITE_NAME = "MEHKAM LUXE";

interface BuildPageMetadataInput {
  title?: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}

/**
 * Builds complete, non-shallow-merged Next.js Metadata for each route so
 * OpenGraph, Twitter, and canonical URLs never lose inherited root fields.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  image = "/images/hero-our-services.jpg",
  imageAlt = "MEHKAM LUXE — Bespoke Event Fragrance Experiences",
}: BuildPageMetadataInput): Metadata {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Where Royal Traditions Meet the Art of Fragrance`;
  const canonicalPath = path === "/" ? "/" : path;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalPath,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 675,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
