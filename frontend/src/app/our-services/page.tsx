import type { Metadata } from "next";
import Image from "next/image";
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
    "Explore bespoke ambient scenting services for weddings, corporate events, festivals, and private celebrations across India.",
  alternates: { canonical: "/our-services" },
  openGraph: {
    title: "Our Services | MEHKAM LUXE",
    description:
      "Bespoke venue scenting and discreet micro-diffusion for weddings, corporate events, festivals, and private gatherings.",
    url: "/our-services",
    images: [{ url: "/images/hero-our-services.jpg", width: 1200, height: 675 }],
  },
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

const VENUE_PLANNING = [
  {
    eyebrow: "Indoor Venues",
    title: "Ballrooms, Foyers & Lounges",
    description:
      "Balanced intensity calibrated to ceiling height, HVAC airflow, and guest capacity to ensure a gentle, refined presence throughout dining and networking.",
  },
  {
    eyebrow: "Open-Air Settings",
    title: "Courtyards, Lawns & Mandaps",
    description:
      "Strategic perimeter and entrance placement designed to work with evening breezes, floral installations, and traditional ceremony zones.",
  },
  {
    eyebrow: "Multi-Day Celebrations",
    title: "Distinct Scents Per Ritual",
    description:
      "Pair bright floral or fresh notes for daytime mehendi and haldi ceremonies with deep oud, amber, and sandalwood for evening sangeets and receptions.",
  },
];

const BOOKING_STEPS = [
  {
    step: "Step 01",
    title: "Share Your Venue",
    detail: "Tell us your event type, venue layout, and celebration dates.",
  },
  {
    step: "Step 02",
    title: "Select Your Scents",
    detail: "Pair curated fragrances for entrances, mandaps, halls, or lounges.",
  },
  {
    step: "Step 03",
    title: "We Handle Setup",
    detail: "Our team installs whisper-quiet diffusers discreetly before arrival.",
  },
  {
    step: "Step 04",
    title: "Guests Remember It",
    detail: "With zero smoke or residue, enjoy an inviting atmosphere all event long.",
  },
];

export default async function OurServicesPage() {
  const services = await getServices();

  return (
    <PublicShell>
      <PageHero
        eyebrow="Our Services"
        title="Fragrance Experiences for Every Occasion."
        subtitle="Thoughtfully curated scent atmospheres tailored for weddings, corporate summits, festive galas, and private soirées."
        imageUrl={HERO_FALLBACK_IMAGES.servicesHero}
      />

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
                      className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 max-w-2xl">
                  <span className="font-display text-3xl italic tabular-nums text-gold-text/80">
                    0{idx + 1}
                  </span>
                  <h2 className="mt-2 font-display text-4xl md:text-5xl font-semibold text-royal leading-[1.06] tracking-[-0.015em]">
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
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>


      {/* Venue & Celebration Planning — 3-Column Ivory Band */}
      <section className="bg-ivory/75 py-20 md:py-24 px-6 border-t border-royal/15">
        <div className="max-w-7xl mx-auto">
          <Reveal className="max-w-2xl mb-14">
            <p className="eyebrow">Tailored Execution</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold text-royal leading-[1.06] tracking-[-0.015em]">
              Planned Around Your Venue.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VENUE_PLANNING.map((item, idx) => (
              <Reveal
                key={item.title}
                delay={idx * 80}
                className="bg-cream border border-royal/15 p-7"
              >
                <p className="text-[10.5px] uppercase tracking-[0.2em] text-gold-text font-medium">
                  {item.eyebrow}
                </p>
                <h3 className="mt-2.5 font-display text-2xl font-semibold text-royal">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-charcoal/80 font-normal leading-[1.7]">
                  {item.description}
                </p>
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
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold text-cream leading-[1.06] tracking-[-0.015em]">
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
                  <h3 className="mt-3 font-display text-2xl font-semibold text-cream">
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

      {/* How Booking Works — Clear 4-Step Turnkey Process */}
      <section className="bg-cream py-20 md:py-24 px-6 border-t border-royal/15">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <p className="eyebrow">Simple Booking</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold text-royal leading-[1.06] tracking-[-0.015em]">
              How Booking Works
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 bg-ivory/55 border border-royal/15 p-6 sm:p-10">
            {BOOKING_STEPS.map((b) => (
              <div key={b.step} className="border-t border-royal/15 pt-4">
                <p className="text-[10.5px] uppercase tracking-[0.2em] text-gold-text font-medium">
                  {b.step}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-royal">
                  {b.title}
                </h3>
                <p className="mt-2 text-base text-charcoal/80 font-normal leading-relaxed">
                  {b.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PreFooterCTA heading="Request a Consultation." />
    </PublicShell>
  );
}
