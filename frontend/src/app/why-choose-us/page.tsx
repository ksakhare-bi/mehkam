import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Cpu,
  Gem,
  HeartHandshake,
  Sparkles,
  Wrench,
} from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageHero } from "@/components/layout/PageHero";
import { PreFooterCTA } from "@/components/layout/PreFooterCTA";
import { Reveal } from "@/components/layout/Reveal";
import { HERO_MOBILE_IMAGES } from "@/lib/site-defaults";
import { getSiteMedia } from "@/lib/content-service";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Why Choose Us",
  description:
    "The MEHKAM LUXE Difference: premium fragrance selection, discreet cold-air diffusion, personalised experiences, and white-glove setup.",
  path: "/why-choose-us",
  image: "/images/hero-why-choose-us.jpg",
  imageAlt: "Why Choose MEHKAM LUXE",
});

const PROMISE_PILLARS = [
  {
    title: "Premium Fragrance Selection",
    description:
      "Carefully selected fine fragrances chosen for depth, balance, and gracious hospitality.",
    Icon: Gem,
  },
  {
    title: "Modern Fragrance Solutions",
    description:
      "Discreet, contemporary diffusion designed to complement heritage palaces and modern venues.",
    Icon: Cpu,
  },
  {
    title: "Personalised Experiences",
    description:
      "Tailored scent atmospheres shaped around the identity and mood of your occasion.",
    Icon: HeartHandshake,
  },
  {
    title: "Attention to Every Detail",
    description:
      "Thoughtful planning and punctual coordination from discreet setup to farewell.",
    Icon: Sparkles,
  },
  {
    title: "Seamless Setup",
    description:
      "Installed and calibrated quietly ahead of guest arrival without disrupting decor.",
    Icon: Wrench,
  },
  {
    title: "Thoughtful Guidance",
    description:
      "Dedicated support from consultation to event day so every space feels effortless.",
    Icon: CalendarCheck,
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Understand Your Requirements.",
    description:
      "We listen to your event schedule, venue layout, and the atmosphere you envision.",
  },
  {
    step: "02",
    title: "Select Your Fragrance Experience.",
    description:
      "We guide you through our fragrance families to pair notes with each celebration.",
  },
  {
    step: "03",
    title: "Plan the Fragrance Setup.",
    description:
      "We coordinate discreet placement and timing with your planners and venue team.",
  },
  {
    step: "04",
    title: "Experience the Difference.",
    description:
      "Welcome guests into a seamlessly scented celebration that leaves a lasting impression.",
  },
];

export default async function WhyChooseUsPage() {
  const siteMedia = await getSiteMedia();

  return (
    <PublicShell>
      <PageHero
        eyebrow="Why Choose Us"
        title="The MEHKAM LUXE Difference."
        subtitle="Every occasion has its own identity. We believe its fragrance should be just as special."
        imageUrl={siteMedia.whyHeroUrl}
        mobileImageUrl={HERO_MOBILE_IMAGES.whyHero}
      />

      {/* Our Promise — 3x2 Hairline Grid (no outer box border, matching reference) */}
      <section className="bg-cream py-20 md:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <p className="eyebrow">Our Promise</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold text-royal leading-[1.06] tracking-[-0.015em]">
              Why choose us
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-royal/15">
            {PROMISE_PILLARS.map(({ title, description, Icon }, idx) => (
              <Reveal
                key={title}
                delay={idx * 70}
                className="p-8 md:p-10 border-b border-royal/15 md:border-r lg:[&:nth-child(3n)]:border-r-0 md:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r"
              >
                <Icon className="h-5 w-5 text-gold-text" strokeWidth={1.5} />
                <h3 className="mt-5 font-display text-2xl font-semibold text-royal">
                  {title}
                </h3>
                <p className="mt-3 text-sm text-charcoal/75 font-normal leading-relaxed">
                  {description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process — 4-Column Top-Bordered Grid */}
      <section className="bg-ivory/75 py-20 md:py-28 px-6 border-t border-royal/15">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <p className="eyebrow">Our Process</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold text-royal leading-[1.06] tracking-[-0.015em]">
              From vision to atmosphere
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal
                key={item.step}
                delay={idx * 80}
                className="border-t border-royal/20 pt-6"
              >
                <span className="text-xs tabular-nums tracking-[0.22em] text-gold-text font-medium">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-royal">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-charcoal/75 font-normal leading-relaxed">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Architectural Craft Split — Photo Left, Diffusion Precision Right */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[480px] border-t border-royal/15">
        <div className="relative min-h-[340px] lg:min-h-[480px] bg-ivory">
          <Image
            src="https://images.unsplash.com/photo-1535683577427-740aaac4ec25?auto=format&fit=crop&w=1200&q=80"
            alt="Luxury crystal fragrance flacons in warm light"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="bg-charcoal text-cream flex items-center px-8 sm:px-14 lg:px-20 py-16 md:py-20">
          <Reveal className="max-w-lg">
            <p className="eyebrow-light">Discreet Engineering</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold text-cream leading-[1.06] tracking-[-0.015em]">
              Invisible Presence, Unforgettable Atmosphere.
            </h2>
            <p className="mt-5 text-[15px] text-ivory/80 font-normal leading-[1.7]">
              Guests never see our hardware or smell harsh artificial sprays.
              Our cold-air micro-diffusion preserves the delicate top, heart,
              and base notes of pure fine fragrance across high-ceiling halls and
              open-air mandaps alike.
            </p>
            <div className="mt-8">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-cream border-b border-gold pb-1.5 hover:text-gold-light transition-colors duration-300"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Venue & Safety Assurances — 4-Column Cream Strip */}
      <section className="bg-cream py-16 md:py-20 px-6 border-t border-royal/15">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <Reveal className="border-t border-royal/15 pt-5">
            <p className="text-[10.5px] uppercase tracking-[0.2em] text-gold-text font-medium">
              Zero Residue
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-royal">
              Decor &amp; Fabric Safe
            </h3>
            <p className="mt-2 text-sm text-charcoal/80 font-normal leading-relaxed">
              Dry micro-mist technology leaves zero oil marks on florals,
              drapery, marble, or couture attire.
            </p>
          </Reveal>
          <Reveal delay={70} className="border-t border-royal/15 pt-5">
            <p className="text-[10.5px] uppercase tracking-[0.2em] text-gold-text font-medium">
              Whisper Quiet
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-royal">
              Discreet Placement
            </h3>
            <p className="mt-2 text-sm text-charcoal/80 font-normal leading-relaxed">
              Compact diffusers tuck seamlessly behind floral arrangements and
              architectural pillars.
            </p>
          </Reveal>
          <Reveal delay={140} className="border-t border-royal/15 pt-5">
            <p className="text-[10.5px] uppercase tracking-[0.2em] text-gold-text font-medium">
              IFRA Standards
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-royal">
              Guest-Friendly Purity
            </h3>
            <p className="mt-2 text-sm text-charcoal/80 font-normal leading-relaxed">
              Crafted to international fine-fragrance safety standards for
              comfortable all-evening hospitality.
            </p>
          </Reveal>
          <Reveal delay={210} className="border-t border-royal/15 pt-5">
            <p className="text-[10.5px] uppercase tracking-[0.2em] text-gold-text font-medium">
              Precision Timing
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-royal">
              All-Event Longevity
            </h3>
            <p className="mt-2 text-sm text-charcoal/80 font-normal leading-relaxed">
              Calibrated diffusion cycles maintain a steady, balanced scent from
              guest arrival to final farewell.
            </p>
          </Reveal>
        </div>
      </section>

      <PreFooterCTA />
    </PublicShell>
  );
}
