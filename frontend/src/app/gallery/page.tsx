import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageHero } from "@/components/layout/PageHero";
import { PreFooterCTA } from "@/components/layout/PreFooterCTA";
import { GalleryClient } from "@/components/public/GalleryClient";
import { HERO_FALLBACK_IMAGES } from "@/lib/site-defaults";
import { getGalleryItems, getSiteContact } from "@/lib/content-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore wedding fragrance atmospheres, corporate events, festivals, private celebrations, and discreet installations.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const [items, contact] = await Promise.all([
    getGalleryItems(),
    getSiteContact(),
  ]);

  return (
    <PublicShell>
      <PageHero
        eyebrow="Gallery"
        title="Experiences That Stay With You."
        subtitle="Creating unforgettable celebrations through the art of fragrance."
        imageUrl={HERO_FALLBACK_IMAGES.galleryHero}
      />

      <section className="bg-cream py-20 md:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <GalleryClient
            items={items}
            instagramHandle={contact.instagramHandle}
            instagramUrl={contact.instagramUrl}
          />
        </div>
      </section>

      <PreFooterCTA />
    </PublicShell>
  );
}
