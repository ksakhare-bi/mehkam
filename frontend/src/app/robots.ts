import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mehkamluxe.com";
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin",
        "/api/",
        "/gallery",
        "/fragrance-collection",
        "/about",
        "/services",
        "/contact",
      ],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
