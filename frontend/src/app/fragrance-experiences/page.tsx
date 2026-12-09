import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeader } from "@/components/layout/SectionHeader";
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

      <section className="bg-cream section-band">
        <div className="max-w-[1280px] mx-auto">
          <SectionHeader
            eyebrow="Curated Environments"
            title="Six Signature Experience Zones"
            subtitle="Each space carries its own rhythm and hospitality—our service shapes the scent atmosphere around your guests, never distracting from the setting."
          />

          <div className="mt-14 space-y-16">
            {experiences.map((exp, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <Reveal key={exp.id}>
                  <article
                    id={exp.slug}
                    className="jharokha-card p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
                  >
                  <div
                    className={`lg:col-span-5 ${reversed ? "lg:order-2" : ""}`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden border border-gold/40 bg-ivory">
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
                    className={`lg:col-span-7 ${reversed ? "lg:order-1" : ""}`}
                  >
                    <p className="eyebrow">Experience 0{idx + 1}</p>
                    <h2 className="mt-2 font-display text-3xl md:text-4xl text-royal">
                      {exp.title}
                    </h2>
                    <p className="mt-4 text-base text-charcoal/90 leading-relaxed max-w-[65ch]">
                      {exp.description}
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-gold/25 pt-5">
                      <div>
                        <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-gold-text">
                          Suitable Event Types
                        </h3>
                        <ul className="mt-2 space-y-1 text-sm text-charcoal/85">
                          {exp.suitableEvents.map((ev) => (
                            <li key={ev}>◆ {ev}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-gold-text">
                          Fragrance Selection Approach
                        </h3>
                        <p className="mt-2 text-sm text-charcoal/85 leading-relaxed">
                          {exp.selectionApproach}
                        </p>
                      </div>
                    </div>

                    <div className="mt-7">
                      <Link
                        href={`/contact-us?service=${encodeURIComponent(
                          exp.title
                        )}`}
                        className="btn-royal"
                      >
                        Enquire About This Experience
                      </Link>
                    </div>
                  </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <PreFooterCTA />
    </PublicShell>
  );
}
