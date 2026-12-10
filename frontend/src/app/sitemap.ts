import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/our-services",
    "/about-us",
    "/fragrance-experiences",
    "/why-choose-us",
    "/contact-us",
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
  }));
}
