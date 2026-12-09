import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { HERO_FALLBACK_IMAGES } from "@/lib/site-defaults";
import { getServices } from "@/lib/content-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore bespoke fragrance experiences for weddings, corporate events, festivals, and private celebrations.",
};

const APPROACH_STEPS = [
  {
    number: "01",
    title: "How It Works",
    description:
      "We begin by understanding your celebration, guest flow, venue layout, and the emotional atmosphere you wish to evoke.",
  },
  {
    number: "02",
    title: "Fragrance Selection",
    description:
      "Our specialists guide you through curated fragrance families—pairing notes that harmonize with your florals, cuisine, and time of day.",
  },
  {
    number: "03",
    title: "Event Planning",
    description:
      "We map fragrance zones across entrances, mandaps, dining areas, and lounges so every transition feels natural and unhurried.",
  },
  {
    number: "04",
    title: "Fragrance Setup & Installation",
    description:
      "Our team discreetly installs and calibrates modern diffusion solutions ahead of guest arrival, blending invisibly into your decor.",
  },
];

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <PublicShell>
      <PageHero
        eyebrow="Our Services"
        title="Fragrance Experiences for Every Occasion."
        subtitle="Thoughtfully curated scent atmospheres tailored to weddings, corporate gatherings, festivals, and private celebrations."
        imageUrl={HERO_FALLBACK_IMAGES.servicesHero}
      />

      {/* Alternating Service Detail Sections */}
      <section className="jali-bg-light py-20 md:py-28 px-6">
        <div className="max-w-7xl mx-auto space-y-24">
          {services.map((service, index) => {
            const isEven = index % 2 === 1;
            return (
              <div
                key={service.id}
                id={service.slug}
                className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
              >
                <div
                  className={`lg:col-span-5 flex justify-center ${
                    isEven ? "lg:order-2" : ""
                  }`}
                >
                  <div className="arch-frame w-full max-w-md aspect-[4/5] overflow-hidden bg-ivory">
                    <Image
                      src={service.imageUrl}
                      alt={service.title}
                      fill
                      className="object-cover rounded-t-full"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 ${isEven ? "lg:order-1" : ""}`}
                >
                  <p className="eyebrow">{service.numberLabel}</p>
                  <h2 className="mt-3 font-display text-4xl md:text-5xl text-royal leading-[1.1]">
                    {service.title}
                  </h2>
                  <div className="flex items-center gap-3 my-5" aria-hidden="true">
                    <span className="h-px w-10 bg-gold/60" />
                    <span className="text-gold text-xs leading-none">◆</span>
                  </div>
                  <p className="text-sm md:text-base text-charcoal/85 leading-relaxed font-light max-w-xl">
                    {service.fullDescription}
                  </p>

                  {service.highlights.length > 0 ? (
                    <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
                      {service.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-center gap-2.5 text-xs text-charcoal/85"
                        >
                          <span className="h-5 w-5 rounded-full border border-gold/60 flex items-center justify-center text-royal shrink-0">
                            <Check className="h-3 w-3" />
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <div className="mt-8">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="btn-royal"
                    >
                      Enquire About This
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Our Approach / Additional Blueprint Sections */}
      <section className="jali-bg-dark text-cream py-20 md:py-28 px-6 border-t border-gold/30">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Our Approach"
            title="From Vision to Atmosphere"
            subtitle="Every celebration follows a calm, structured process from initial consultation to discreet setup."
            light
          />

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {APPROACH_STEPS.map((step) => (
              <div
                key={step.number}
                className="border-t border-gold/45 pt-6"
              >
                <span className="font-display text-3xl text-gold">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-2xl text-cream">
                  {step.title}
                </h3>
                <p className="mt-3 text-xs text-ivory/80 leading-relaxed font-light">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center border-t border-gold/25 pt-14">
            <p className="eyebrow text-gold">Request a Consultation</p>
            <h3 className="mt-3 font-display text-3xl md:text-4xl text-cream">
              Let Us Design Your Event&apos;s Signature Atmosphere
            </h3>
            <div className="mt-7">
              <Link href="/contact" className="btn-gold-outline">
                Book a Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
