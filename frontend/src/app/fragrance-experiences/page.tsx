import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
    "Discover how thoughtfully selected fragrances can transform wedding entrances, reception halls, corporate spaces, and special celebrations.",
  alternates: { canonical: "/fragrance-experiences" },
};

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
                  <h2 className="mt-2 font-display text-3xl md:text-4xl font-medium text-royal leading-[1.08] tracking-[-0.015em]">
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

                  <div className="mt-8">
                    <Link
                      href={`/contact-us?service=${encodeURIComponent(
                        exp.title
                      )}`}
                      className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-royal border-b border-gold pb-1.5 hover:text-gold-text transition-colors"
                    >
                      <span>Enquire About This</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <PreFooterCTA />
    </PublicShell>
  );
}
