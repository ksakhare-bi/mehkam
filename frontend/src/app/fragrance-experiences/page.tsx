import type { Metadata } from "next";
import Image from "next/image";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageHero } from "@/components/layout/PageHero";
import { PreFooterCTA } from "@/components/layout/PreFooterCTA";
import { FragranceCarousel } from "@/components/public/FragranceCarousel";
import { Reveal } from "@/components/layout/Reveal";
import { HERO_MOBILE_IMAGES } from "@/lib/site-defaults";
import { getExperiences, getFragrances, getSiteMedia } from "@/lib/content-service";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "Fragrance Experiences",
  description:
    "Discover how thoughtfully selected fragrances transform wedding entrances, reception halls, corporate spaces, and special celebrations.",
  path: "/fragrance-experiences",
  image: "/images/hero-fragrance-experiences.jpg",
  imageAlt: "MEHKAM LUXE Fragrance Experiences",
});

export default async function FragranceExperiencesPage() {
  const [experiences, fragrances, siteMedia] = await Promise.all([
    getExperiences(),
    getFragrances(),
    getSiteMedia(),
  ]);

  return (
    <PublicShell>
      <PageHero
        eyebrow="Fragrance Experiences"
        title="Signature Scenting for Every Space & Moment."
        subtitle="From grand wedding entrances to intimate dinners, each space receives a fragrance tailored to its mood."
        imageUrl={siteMedia.experiencesHeroUrl}
        mobileImageUrl={HERO_MOBILE_IMAGES.experiencesHero}
      />

      <section className="bg-cream px-6">
        <div className="max-w-7xl mx-auto divide-y divide-royal/15">
          {experiences.map((exp, idx) => (
            <Reveal key={exp.id}>
              <article
                id={exp.slug}
                className="py-12 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-16 items-center"
              >
                <div
                  className={`lg:col-span-5 ${idx % 2 === 1 ? "lg:order-2" : ""
                    }`}
                >
                  <div className="group relative aspect-[4/3] w-full overflow-hidden rounded bg-ivory ring-1 ring-inset ring-royal/10">
                    <Image
                      src={exp.imageUrl}
                      alt={exp.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 rounded"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 ${idx % 2 === 1 ? "lg:order-1" : ""
                    }`}
                >
                  <span className="text-xs tabular-nums tracking-[0.22em] text-gold-text font-medium">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold text-royal leading-[1.08] tracking-[-0.015em]">
                    {exp.title}
                  </h2>
                  <p className="mt-4 text-[15px] md:text-base text-charcoal/80 font-normal leading-[1.7] max-w-2xl">
                    {exp.description}
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-royal/15 pt-5 max-w-2xl">
                    <div>
                      <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-text">
                        Suitable Event Types
                      </h3>
                      <ul className="mt-2 space-y-1 text-[15px] md:text-base text-charcoal/80 font-normal">
                        {exp.suitableEvents.map((ev) => (
                          <li key={ev}>◆  {ev}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-text">
                        Fragrance Selection Approach
                      </h3>
                      <p className="mt-2 text-[15px] md:text-base text-charcoal/80 font-normal leading-relaxed">
                        {exp.selectionApproach}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Signature Olfactory Families — 5-Column Showcase */}
      <section className="bg-ivory/75 py-20 md:py-24 px-6 border-t border-royal/15">
        <div className="max-w-7xl mx-auto">
          <Reveal className="max-w-2xl mb-14">
            <p className="eyebrow">Olfactory Palette</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold text-royal leading-[1.06] tracking-[-0.015em]">
              Our Five Fragrance Families.
            </h2>
            <p className="mt-4 text-[15px] text-charcoal/80 font-normal leading-[1.7]">
              Every celebration space is paired with compositions drawn from five
              distinct olfactory families, balanced for decor and airflow.
            </p>
          </Reveal>

          <FragranceCarousel fragrances={fragrances} variant="experiences" />
        </div>
      </section>

      <PreFooterCTA />
    </PublicShell>
  );
}
