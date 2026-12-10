import type { Metadata } from "next";
import Image from "next/image";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageHero } from "@/components/layout/PageHero";
import { PreFooterCTA } from "@/components/layout/PreFooterCTA";
import { Reveal } from "@/components/layout/Reveal";
import { HERO_FALLBACK_IMAGES } from "@/lib/site-defaults";
import { getExperiences } from "@/lib/content-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Fragrance Experiences",
  description:
    "Discover how thoughtfully selected fragrances transform wedding entrances, reception halls, corporate spaces, and special celebrations.",
  alternates: { canonical: "/fragrance-experiences" },
  openGraph: {
    title: "Fragrance Experiences | MEHKAM LUXE",
    description:
      "Explore curated scent environments and our five signature olfactory families for unforgettable celebrations.",
    url: "/fragrance-experiences",
    images: [
      {
        url: "/images/hero-fragrance-experiences.jpg",
        width: 1200,
        height: 675,
      },
    ],
  },
};

const OLFACTORY_FAMILIES = [
  {
    name: "Floral",
    notes: "Rose · Mogra · Lavender",
    mood: "Romantic, welcoming, and luminous, making it ideal for wedding entrances, mandaps, and daytime celebrations.",
    imageUrl: "/images/fragrance-floral.jpg",
  },
  {
    name: "Woody",
    notes: "Sandalwood · Cedarwood",
    mood: "Grounding, regal warmth suited for heritage halls, executive lounges, and intimate dinners.",
    imageUrl: "/images/fragrance-woody.jpg",
  },
  {
    name: "Oriental",
    notes: "Oud · Amber · Musk",
    mood: "Opulent evening depth crafted for grand receptions, sangeet nights, and festive galas.",
    imageUrl: "/images/fragrance-oriental.jpg",
  },
  {
    name: "Fresh",
    notes: "Citrus · Green Tea · Aquatic",
    mood: "Crisp, uplifting clarity designed for corporate summits, brand launches, and modern spaces.",
    imageUrl: "/images/fragrance-fresh.jpg",
  },
  {
    name: "Sweet",
    notes: "Vanilla · Caramel · Hot Spices",
    mood: "Inviting celebratory warmth for milestone soirées and winter courtyard gatherings.",
    imageUrl: "/images/fragrance-sweet.jpg",
  },
];

export default async function FragranceExperiencesPage() {
  const experiences = await getExperiences();

  return (
    <PublicShell>
      <PageHero
        eyebrow="Fragrance Experiences"
        title="The Art of Creating Memorable Atmospheres."
        subtitle="Discover how thoughtfully selected fragrances can transform the atmosphere of your special occasion."
        imageUrl={HERO_FALLBACK_IMAGES.experiencesHero}
      />

      <section className="bg-cream px-6">
        <div className="max-w-7xl mx-auto divide-y divide-royal/15">
          {experiences.map((exp, idx) => (
            <Reveal key={exp.id}>
              <article
                id={exp.slug}
                className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                <div
                  className={`lg:col-span-5 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory ring-1 ring-inset ring-royal/10">
                    <Image
                      src={exp.imageUrl}
                      alt={exp.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 ${
                    idx % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <span className="text-xs tabular-nums tracking-[0.22em] text-gold-text font-medium">
                    0{idx + 1}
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
                      <ul className="mt-2 space-y-1 text-sm text-charcoal/80 font-normal">
                        {exp.suitableEvents.map((ev) => (
                          <li key={ev}>◆ {ev}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-text">
                        Fragrance Selection Approach
                      </h3>
                      <p className="mt-2 text-sm text-charcoal/80 font-normal leading-relaxed">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {OLFACTORY_FAMILIES.map((fam, idx) => (
              <Reveal key={fam.name} delay={idx * 70}>
                <div className="bg-cream border border-royal/15 h-full flex flex-col">
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-charcoal/10">
                    <Image
                      src={fam.imageUrl}
                      alt={`${fam.name} fragrance family`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <p className="absolute bottom-3 left-3 right-3 text-[10px] uppercase tracking-[0.16em] text-ivory/95 font-medium">
                      {fam.notes}
                    </p>
                  </div>
                  <div className="p-5 flex-1">
                    <h3 className="font-display text-2xl font-semibold text-royal">
                      {fam.name}
                    </h3>
                    <p className="mt-2 text-xs text-charcoal/80 font-normal leading-relaxed">
                      {fam.mood}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PreFooterCTA />
    </PublicShell>
  );
}
