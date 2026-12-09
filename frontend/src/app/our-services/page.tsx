import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageHero } from "@/components/layout/PageHero";
import { PreFooterCTA } from "@/components/layout/PreFooterCTA";
import { Reveal } from "@/components/layout/Reveal";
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
      "We understand your celebration, venue layout, and the atmosphere you wish to create.",
  },
  {
    number: "02",
    title: "Fragrance Selection",
    description:
      "Our specialists guide you through curated fragrance families suited to your decor and timing.",
  },
  {
    number: "03",
    title: "Event Planning",
    description:
      "We map fragrance zones across entrances, ceremonies, and lounges for seamless flow.",
  },
  {
    number: "04",
    title: "Fragrance Setup and Installation",
    description:
      "Our team discreetly installs and calibrates diffusion ahead of guest arrival.",
  },
];

export default async function OurServicesPage() {
  const services = await getServices();

  return (
    <PublicShell>
      <PageHero
        eyebrow="Our Services"
        title="Fragrance Experiences for Every Occasion."
        imageUrl={HERO_FALLBACK_IMAGES.servicesHero}
      />

      {/* Service Jump Navigation Strip */}
      <nav
        aria-label="Service sections"
        className="bg-ivory/75 border-b border-royal/15 px-6 py-4"
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-x-8 gap-y-2">
          {services.map((service, idx) => (
            <a
              key={service.id}
              href={`#${service.slug}`}
              className="text-[11px] uppercase tracking-[0.2em] text-royal/80 hover:text-gold-text transition-colors"
            >
              <span className="text-gold-text tabular-nums mr-2 font-medium">0{idx + 1}</span>
              {service.title}
            </a>
          ))}
        </div>
      </nav>

      {/* 4 Stacked Service Detail Sections (Photo Left + Full Details & Highlights Right) */}
      <section className="bg-cream px-6">
        <div className="max-w-7xl mx-auto divide-y divide-royal/15">
          {services.map((service, idx) => (
            <Reveal key={service.id}>
              <div
                id={service.slug}
                className="scroll-mt-24 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div className="lg:col-span-5">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory ring-1 ring-inset ring-royal/10">
                    <Image
                      src={service.imageUrl}
                      alt={service.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-charcoal/35 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 max-w-2xl">
                  <span className="font-display text-3xl italic tabular-nums text-gold-text/80">
                    0{idx + 1}
                  </span>
                  <h2 className="mt-2 font-display text-4xl md:text-5xl font-medium text-royal leading-[1.06] tracking-[-0.015em]">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-[15px] md:text-base text-charcoal/80 leading-[1.75] font-normal">
                    {service.fullDescription}
                  </p>

                  {service.highlights && service.highlights.length > 0 ? (
                    <div className="mt-6 pt-5 border-t border-royal/15">
                      <p className="text-[10.5px] uppercase tracking-[0.22em] text-gold-text font-medium mb-3">
                        Included in This Experience
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-charcoal/80 font-normal">
                        {service.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-gold-text text-xs mt-1">◆</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  <div className="mt-8">
                    <Link
                      href={`/contact-us?service=${encodeURIComponent(
                        service.title
                      )}`}
                      className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-royal border-b border-gold pb-1.5 hover:text-gold-text transition-colors"
                    >
                      <span>Enquire About This</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Occasions We Scent — 4-Column Card Grid */}
      <section className="bg-ivory/75 py-20 md:py-28 px-6 border-t border-royal/15">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <p className="eyebrow">Event Scenting</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-medium text-royal leading-[1.06] tracking-[-0.015em]">
              Occasions we scent
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.slice(0, 4).map((service, idx) => (
              <Reveal key={`card-${service.id}`} delay={idx * 80} className="h-full">
                <Link
                  href={`/contact-us?service=${encodeURIComponent(
                    service.title
                  )}`}
                  className="group block bg-cream h-full border border-royal/15 hover:border-gold/80 transition-colors duration-300"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal">
                    <Image
                      src={service.imageUrl}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-charcoal/35 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl font-medium text-royal group-hover:text-gold-text transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-xs text-charcoal/75 font-normal leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach — Dark Charcoal 4-Column Grid */}
      <section className="bg-charcoal text-cream py-20 md:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <p className="eyebrow-light">Our Approach</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-medium text-cream leading-[1.06] tracking-[-0.015em]">
              From vision to atmosphere
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {APPROACH_STEPS.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 80}>
                <div className="border-t border-gold/40 pt-6">
                  <span className="text-xs tabular-nums tracking-[0.22em] text-gold-light font-medium">
                    {step.number}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-medium text-cream">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm text-ivory/75 font-normal leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PreFooterCTA heading="Request a Consultation." />
    </PublicShell>
  );
}
