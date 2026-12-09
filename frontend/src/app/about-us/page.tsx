import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageHero } from "@/components/layout/PageHero";
import { PreFooterCTA } from "@/components/layout/PreFooterCTA";
import { Reveal } from "@/components/layout/Reveal";
import { HERO_FALLBACK_IMAGES } from "@/lib/site-defaults";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The Story Behind MEHKAM LUXE — transforming celebrations and special occasions through the art of fragrance.",
  alternates: { canonical: "/about-us" },
};

const PILLARS = [
  {
    title: "Our Vision",
    description:
      "To make fragrance an essential part of extraordinary celebrations and memorable spaces.",
  },
  {
    title: "Our Mission",
    description:
      "To bring together premium fragrances, modern diffusion solutions and personalised experiences.",
  },
  {
    title: "Our Philosophy",
    description:
      "Every occasion has its own identity. We believe its fragrance should be just as special.",
  },
];

export default function AboutUsPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="About Us"
        title="The Story Behind MEHKAM LUXE."
        imageUrl={HERO_FALLBACK_IMAGES.aboutHero}
      />

      {/* 1. Our Story — 2-column split (40% / 60%) */}
      <section className="bg-cream py-20 md:py-28 px-6">
        <Reveal className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow">Our Story</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl text-royal leading-[1.08]">
              Fragrance as an emotion.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base text-charcoal/85 leading-relaxed font-light max-w-2xl">
            <p>
              MEHKAM LUXE is a luxury fragrance experience brand dedicated to
              transforming celebrations and special occasions through the art of
              fragrance.
            </p>
            <p>
              We believe fragrance is more than an aroma. It is an emotion, an
              experience and a beautiful way to create lasting memories.
            </p>
            <p>
              From grand weddings to intimate celebrations and corporate
              gatherings, our aim is to bring elegance and a distinctive
              fragrance atmosphere to every occasion.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 2. Vision, Mission, Philosophy — 3 columns with vertical dividers on warm ivory */}
      <section className="bg-ivory/75 py-20 md:py-24 px-6 border-y border-royal/15">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-royal/15">
          {PILLARS.map((pillar, idx) => (
            <Reveal
              key={pillar.title}
              delay={idx * 90}
              className="py-8 md:py-4 md:px-10 first:md:pl-0 last:md:pr-0"
            >
              <span className="text-xs tracking-[0.22em] text-gold-text">
                0{idx + 1}
              </span>
              <h3 className="mt-3 font-display text-3xl text-royal">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm text-charcoal/80 leading-relaxed font-light">
                {pillar.description}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Full-Bleed 50/50 Split — Photo Left, Dark Charcoal Right */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[520px]">
        <div className="relative min-h-[380px] lg:min-h-[520px] bg-charcoal">
          <Image
            src="/images/pexels-jonathanborba-12031176.jpg"
            alt="MEHKAM LUXE celebration atmosphere"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="bg-charcoal text-cream flex items-center px-8 sm:px-14 lg:px-20 py-16 md:py-24">
          <Reveal className="max-w-lg">
            <p className="eyebrow-light">What We Offer</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl text-cream leading-[1.08]">
              Where Royal Traditions Meet the Art of Fragrance.
            </h2>
            <p className="mt-5 text-sm md:text-base text-ivory/80 font-light leading-relaxed">
              Every occasion has its own identity. We believe its fragrance
              should be just as special.
            </p>
            <div className="mt-8">
              <Link
                href="/our-services"
                className="inline-flex items-center gap-2 text-[11px] font-normal uppercase tracking-[0.24em] text-cream border-b border-gold pb-1.5 hover:text-gold transition-colors"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <PreFooterCTA />
    </PublicShell>
  );
}
