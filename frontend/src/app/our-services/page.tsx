import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Reveal } from "@/components/layout/Reveal";
import { ArchMask } from "@/components/ornaments/ArchMask";
import { HERO_FALLBACK_IMAGES } from "@/lib/site-defaults";
import { getServices } from "@/lib/content-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore bespoke fragrance experiences for weddings, corporate events, festivals, and private celebrations.",
  alternates: { canonical: "/our-services" },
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

export default async function OurServicesPage() {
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
      <section className="bg-cream section-band">
        <div className="max-w-[1280px] mx-auto space-y-24">
          {services.map((service, index) => {
            const isEven = index % 2 === 1;
            return (
              <Reveal key={service.id}>
                <div
                  id={service.slug}
                  className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
                >
                <div
                  className={`lg:col-span-5 flex justify-center ${
                    isEven ? "lg:order-2" : ""
                  }`}
                >
                  <ArchMask className="max-w-md aspect-[4/5]">
                    <Image
                      src={service.imageUrl}
                      alt={service.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                  </ArchMask>
                </div>

                <div className={`lg:col-span-7 ${isEven ? "lg:order-1" : ""}`}>
                  <p className="eyebrow">{service.numberLabel}</p>
                  <h2 className="mt-3 font-display heading-h2 text-royal">
                    {service.title}
                  </h2>
                  <div
                    className="flex items-center gap-3 my-5 text-gold"
                    aria-hidden="true"
                  >
                    <span className="h-px w-12 bg-current opacity-60" />
                    <span className="text-xs leading-none">◆</span>
                  </div>
                  <p className="text-base text-charcoal/90 leading-relaxed max-w-[65ch]">
                    {service.fullDescription}
                  </p>

                  {service.highlights.length > 0 ? (
                    <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
                      {service.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-center gap-2.5 text-sm text-charcoal/85"
                        >
                          <span className="h-5 w-5 rounded-full border border-gold flex items-center justify-center text-royal shrink-0">
                            <Check className="h-3 w-3" />
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <div className="mt-8">
                    <Link
                      href={`/contact-us?service=${encodeURIComponent(
                        service.title
                      )}`}
                      className="btn-royal"
                    >
                      Enquire About This
                    </Link>
                  </div>
                </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Our Approach / Process */}
      <section className="bg-charcoal text-cream section-band border-t border-gold/30 section-jaali">
        <div className="relative z-10 max-w-[1280px] mx-auto">
          <SectionHeader
            eyebrow="Our Approach"
            title="From Vision to Atmosphere"
            subtitle="Every celebration follows a calm, structured process from initial consultation to discreet setup."
            light
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {APPROACH_STEPS.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 90}>
                <div className="border-t border-gold/50 pt-6">
                <span className="font-accent italic text-3xl text-gold">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-2xl text-cream">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm text-ivory/85 leading-relaxed">
                  {step.description}
                </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 text-center border-t border-gold/25 pt-14">
            <p className="eyebrow-light">Request a Consultation</p>
            <h3 className="mt-3 font-display text-3xl md:text-4xl text-cream">
              Let Us Design Your Event&apos;s Signature Atmosphere
            </h3>
            <div className="mt-7">
              <Link href="/contact-us" className="btn-royal">
                Book a Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
