import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { PreFooterCTA } from "@/components/layout/PreFooterCTA";
import { FragranceCollectionClient } from "@/components/public/FragranceCollectionClient";
import { HERO_FALLBACK_IMAGES } from "@/lib/site-defaults";
import { getFragrances } from "@/lib/content-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Fragrance Collection",
  description:
    "Explore our curated Floral, Woody, Oriental, Fresh, and Sweet fragrance families designed for unforgettable event atmospheres.",
  alternates: { canonical: "/fragrance-collection" },
};

export default async function FragranceCollectionPage({
  searchParams,
}: {
  searchParams: Promise<{ family?: string }>;
}) {
  const [fragrances, resolvedSearch] = await Promise.all([
    getFragrances(),
    searchParams,
  ]);

  return (
    <PublicShell>
      <PageHero
        eyebrow="Fragrance Collection"
        title="A World of Exquisite Fragrances."
        subtitle="Discover captivating fragrance profiles designed to create beautiful atmospheres."
        imageUrl={HERO_FALLBACK_IMAGES.collectionHero}
      />

      <section className="bg-cream section-band">
        <div className="max-w-[1280px] mx-auto">
          <SectionHeader
            eyebrow="Curated Profiles"
            title="Explore by Fragrance Family"
            subtitle="Select a fragrance family below to discover signature notes and ideal celebration pairings. Custom selections are tailored during your consultation."
          />

          <div className="mt-12">
            <FragranceCollectionClient
              fragrances={fragrances}
              initialFamily={resolvedSearch.family || "All"}
            />
          </div>
        </div>
      </section>

      <PreFooterCTA />
    </PublicShell>
  );
}
