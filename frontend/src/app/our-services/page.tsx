import type { Metadata } from "next";
import Image from "next/image";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageHero } from "@/components/layout/PageHero";
import { PreFooterCTA } from "@/components/layout/PreFooterCTA";
import { Reveal } from "@/components/layout/Reveal";
import { BookingStepArt } from "@/components/public/BookingStepArt";
import { SprayImage } from "@/components/public/SprayImage";
import { HERO_MOBILE_IMAGES } from "@/lib/site-defaults";
import { getServices, getSiteMedia } from "@/lib/content-service";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "Our Services",
  description:
    "Explore bespoke ambient scenting services for weddings, corporate events, festivals, and private celebrations across India.",
  path: "/our-services",
  image: "/images/hero-our-services.jpg",
  imageAlt: "MEHKAM LUXE Event Fragrance Services",
});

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
    step: "01",
    eyebrow: "Indoor Venues",
    title: "Ballrooms, Foyers & Lounges",
    description:
      "Balanced intensity calibrated to ceiling height, HVAC airflow, and guest capacity to ensure a gentle, refined presence throughout dining and networking.",
    imageUrl: "/images/venue-indoor.jpg",
    hoverImageUrl:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=80",
    specs: ["HVAC Airflow Calibrated", "Banquet & VIP Halls"],
  },
  {
    step: "02",
    eyebrow: "Open-Air Settings",
    title: "Courtyards, Lawns & Mandaps",
    description:
      "Strategic perimeter and entrance placement designed to work with evening breezes, floral installations, and traditional ceremony zones.",
    imageUrl: "/images/venue-open-air.jpg",
    hoverImageUrl: "/images/exp-wedding-venue.jpg",
    specs: ["Breeze-Mapped Placement", "Lawns & Mandaps"],
  },
  {
    step: "03",
    eyebrow: "Multi-Day Celebrations",
    title: "Distinct Scents Per Ritual",
    description:
      "Pair bright floral or fresh notes for daytime mehendi and haldi ceremonies with deep oud, amber, and sandalwood for evening sangeets and receptions.",
    imageUrl: "/images/venue-multiday.jpg",
    hoverImageUrl: "/images/experience-festival-special.jpg",
    specs: ["Haldi to Reception", "Custom Scent Arc"],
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
  const [services, siteMedia] = await Promise.all([
    getServices(),
    getSiteMedia(),
  ]);

  return (
    <PublicShell>
      <PageHero
        eyebrow="Our Services"
        title="Fragrance Experiences for Every Occasion."
        subtitle="Thoughtfully curated scent atmospheres tailored for weddings, corporate summits, festive galas, and private soirées."
        imageUrl={siteMedia.servicesHeroUrl}
        mobileImageUrl={HERO_MOBILE_IMAGES.servicesHero}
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
                  <div className="group relative aspect-[4/3] w-full overflow-hidden rounded bg-ivory ring-1 ring-inset ring-royal/10">
                    <Image
                      src={service.imageUrl}
                      alt={service.title}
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

                <div className="lg:col-span-7 max-w-2xl">
                  <span className="font-display text-3xl italic tabular-nums text-gold-text/80">
                    {String(idx + 1).padStart(2, "0")}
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


      {/* Venue & Celebration Planning — 3-Column Editorial Image & Spec Cards */}
      <section className="bg-ivory/75 py-20 md:py-24 px-6 border-t border-royal/15">
        <div className="max-w-7xl mx-auto">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="eyebrow">Tailored Execution</p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold text-royal leading-[1.06] tracking-[-0.015em]">
                Planned Around Your Venue.
              </h2>
            </div>
            <p className="max-w-md text-sm text-charcoal/75 leading-relaxed">
              Every venue architecture, airflow pattern, and ceremony schedule
              receives a bespoke diffusion map before our team arrives.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {VENUE_PLANNING.map((item, idx) => (
              <Reveal
                key={item.title}
                delay={idx * 80}
                className="group flex flex-col overflow-hidden rounded bg-cream border border-royal/15 shadow-[0_18px_45px_-28px_rgba(73,49,58,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/60"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal">
                  <SprayImage
                    images={[item.imageUrl, item.hoverImageUrl]}
                    alt={item.title}
                    hoverOnly
                    origin={[0, 0]}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="h-px w-5 bg-gold/70" aria-hidden="true" />
                      <p className="text-[10.5px] uppercase tracking-[0.22em] text-gold-text font-medium">
                        {item.eyebrow}
                      </p>
                    </div>
                    <h3 className="mt-2.5 font-display text-2xl font-semibold text-royal leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm text-charcoal/80 font-normal leading-[1.7]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-royal/15 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] font-medium uppercase tracking-[0.16em] text-gold-text">
                    <span>{item.specs[0]}</span>
                    <span aria-hidden="true" className="text-royal/30">·</span>
                    <span>{item.specs[1]}</span>
                  </div>
                </div>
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

      {/* How Booking Works — Vertical Center-Line Alternating Roadmap */}
      <section className="bg-cream py-20 md:py-24 px-6 border-t border-royal/15">
        <div className="max-w-5xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-14 md:mb-16">
            <p className="eyebrow">Simple Booking</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold text-royal leading-[1.06] tracking-[-0.015em]">
              How Booking Works
            </h2>
          </Reveal>

          <div className="relative">
            {/* Vertical timeline line: left-pinned on mobile, centered on md+ */}
            <div
              className="absolute top-4 bottom-4 left-5 md:left-1/2 md:-translate-x-1/2 w-px bg-gradient-to-b from-gold/35 via-gold to-gold/35"
              aria-hidden="true"
            />

            <div className="space-y-8 md:space-y-12">
              {BOOKING_STEPS.map((b, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <Reveal
                    key={b.step}
                    delay={idx * 80}
                    className="relative pl-14 md:pl-0 md:grid md:grid-cols-2 md:gap-14 items-center"
                  >
                    {/* Milestone node */}
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 md:left-1/2 md:-translate-x-1/2 z-10 grid h-10 w-10 md:h-12 md:w-12 shrink-0 place-items-center rounded-full border border-gold bg-cream font-display text-sm md:text-base font-semibold text-royal shadow-[0_6px_18px_-8px_rgba(107,39,55,0.45)]">
                      {String(idx + 1).padStart(2, "0")}
                    </div>

                    {/* Step text — transparent background, alternating left / right on md+ */}
                    <div
                      className={`py-2 ${
                        isLeft
                          ? "md:col-start-1 md:row-start-1 md:text-right md:pr-4"
                          : "md:col-start-2 md:row-start-1 md:text-left md:pl-4"
                      }`}
                    >
                      <p className="text-[10.5px] uppercase tracking-[0.22em] text-gold-text font-medium">
                        {b.step}
                      </p>
                      <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-royal leading-snug">
                        {b.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-[15px] text-charcoal/80 font-normal leading-[1.75]">
                        {b.detail}
                      </p>
                    </div>

                    {/* Transparent-blended illustration on the opposite side */}
                    <div
                      className={`mt-4 md:mt-0 ${
                        isLeft
                          ? "md:col-start-2 md:row-start-1 md:pl-4"
                          : "md:col-start-1 md:row-start-1 md:pr-4"
                      }`}
                    >
                      <BookingStepArt stepIndex={idx} />
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <PreFooterCTA heading="Request a Consultation." />
    </PublicShell>
  );
}
