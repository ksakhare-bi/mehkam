import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageHero } from "@/components/layout/PageHero";
import { PreFooterCTA } from "@/components/layout/PreFooterCTA";
import { Reveal } from "@/components/layout/Reveal";
import { LivingSmoke } from "@/components/public/LivingSmoke";
import { GallerySection } from "@/components/public/GallerySection";
import { HoverSwapImage } from "@/components/public/HoverSwapImage";
import { HERO_MOBILE_IMAGES } from "@/lib/site-defaults";
import { getGalleryVideos, getSiteMedia } from "@/lib/content-service";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "The Story Behind MEHKAM LUXE, transforming celebrations and special occasions through bespoke ambient fragrance.",
  path: "/about-us",
  image: "/images/hero-about-us.jpg",
  imageAlt: "About MEHKAM LUXE perfumery atelier",
});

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

const PURITY_PILLARS = [
  {
    title: "0% Alcohol & Harmful Chemicals",
    subtitle: "Pure Botanical Formulations",
    imageUrl: "/images/purity-zero-alcohol.jpg",
    hoverImageUrl:
      "https://images.unsplash.com/photo-1618828729232-347c3160c820?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "100% Pure Essential Oils",
    subtitle: "Naturally Sourced Extracts",
    imageUrl: "/images/purity-essential-oils.jpg",
    hoverImageUrl:
      "https://images.unsplash.com/photo-1605040056130-38d9faad3534?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Safe & Hypoallergenic",
    subtitle: "Gentle for All Guests, Children & Seniors",
    imageUrl: "/images/purity-hypoallergenic.jpg",
    hoverImageUrl:
      "https://images.unsplash.com/photo-1649674635709-a08fae8d64fb?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Ayurvedic Botanical Integrity",
    subtitle: "Pure Eco-Friendly Wellness",
    imageUrl: "/images/purity-ayurvedic.jpg",
    hoverImageUrl:
      "https://images.unsplash.com/photo-1701190884222-a2139c70ab84?auto=format&fit=crop&w=900&q=80",
  },
];

export default async function AboutUsPage() {
  const [siteMedia, galleryVideos] = await Promise.all([
    getSiteMedia(),
    getGalleryVideos(),
  ]);

  return (
    <PublicShell>
      <PageHero
        eyebrow="About Us"
        title="The Story Behind MEHKAM LUXE."
        subtitle="Transforming celebrations, heritage venues, and corporate gatherings through bespoke olfactory storytelling."
        imageUrl={siteMedia.aboutHeroUrl}
        mobileImageUrl={HERO_MOBILE_IMAGES.aboutHero}
      />

      {/* 1. Our Story — 50/50 Full-Bleed Split (matching Home Essence of MEHKAM LUXE) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[640px]">
        <div className="relative min-h-[380px] lg:min-h-[540px] bg-ivory">
          <Image
            src="https://images.unsplash.com/photo-1627907592593-d4c2884e35f8?auto=format&fit=crop&w=1200&q=80"
            alt="Fresh floral botanicals for MEHKAM LUXE fragrance curation"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/15 to-transparent pointer-events-none"
            aria-hidden="true"
          />
        </div>

        <div className="bg-ivory/75 flex items-center px-8 sm:px-14 lg:px-20 py-16 md:py-24">
          <Reveal className="max-w-lg">
            <p className="eyebrow">Our Story</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-royal leading-[1.06] tracking-[-0.015em]">
              Fragrance as an emotion.
            </h2>

            <div className="mt-6 space-y-4 text-[15px] text-charcoal/80 leading-[1.7] font-normal">
              <p>
                MEHKAM LUXE is a luxury fragrance experience brand dedicated to
                transforming celebrations and special occasions through the art
                of fragrance.
              </p>
              <p>
                We believe fragrance is more than an aroma. It is an emotion, an
                experience and a quiet signature that turns a gathering into a
                lasting memory for every guest.
              </p>
              <p>
                From grand heritage weddings to intimate residence soirées and
                corporate gatherings, our team pairs curated botanicals with
                discreet diffusion engineering so every space feels effortless.
              </p>
            </div>
          </Reveal>
        </div>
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
              <span className="text-xs tabular-nums tracking-[0.22em] text-gold-text font-medium">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-3xl font-semibold text-royal">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm text-charcoal/75 leading-[1.7] font-normal">
                {pillar.description}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 2b. Core Philosophy & Botanical Purity Pillars */}
      <section className="bg-cream py-20 md:py-24 px-6 border-b border-royal/15">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center max-w-3xl mx-auto">
            <p className="eyebrow">Core Philosophy</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-royal leading-[1.1] tracking-[-0.015em]">
              Every celebration is felt before it is seen.
            </h2>
            <p className="mt-5 text-[15px] text-charcoal/80 leading-[1.75] font-normal">
              At Mehkam Luxe, we believe that fragrance is the unseen soul of
              every grand event. We craft invisible atmospheres of pure
              elegance—weaving natural, bespoke scents into the air of Weddings,
              Haldi Mornings, Intimate Soirées, and Prestigious Corporate
              Occasions. Because long after the decor is dismantled, the scent
              remains.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PURITY_PILLARS.map(({ title, subtitle, imageUrl, hoverImageUrl }, idx) => (
              <Reveal
                key={title}
                delay={idx * 70}
                className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-gold/30 bg-charcoal transition-transform duration-300 hover:-translate-y-0.5"
              >
                <HoverSwapImage
                  src={imageUrl}
                  hoverSrc={hoverImageUrl}
                  alt={title}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10 pointer-events-none"
                  aria-hidden="true"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/2 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <LivingSmoke className="mx-auto h-full w-[35%]" />
                </div>
                <div className="absolute inset-x-0 bottom-0 z-20 p-6 text-left">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-cream leading-snug">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-xs text-ivory/85 leading-relaxed">
                    {subtitle}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Full-Bleed 50/50 Split — Photo Left, Dark Charcoal Right */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[520px]">
        <div className="relative min-h-[380px] lg:min-h-[520px] bg-charcoal">
          <Image
            src="https://images.unsplash.com/photo-1663274424477-57f1e62ecc12?auto=format&fit=crop&w=1200&q=80"
            alt="MEHKAM LUXE celebration atmosphere"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none"
            aria-hidden="true"
          />
        </div>
        <div className="bg-charcoal text-cream flex items-center px-8 sm:px-14 lg:px-20 py-16 md:py-24">
          <Reveal className="max-w-lg">
            <p className="eyebrow-light">What We Offer</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold text-cream leading-[1.06] tracking-[-0.015em]">
              Where Royal Traditions Meet the Art of Fragrance.
            </h2>
            <p className="mt-5 text-[15px] text-ivory/80 font-normal leading-[1.7]">
              Every occasion has its own identity. We believe its fragrance
              should be just as special.
            </p>
            <div className="mt-8">
              <Link
                href="/our-services"
                className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-cream border-b border-gold pb-1.5 hover:text-gold-light transition-colors duration-300"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. On-Site Fragrance Films — synced from Admin Videos */}
      <GallerySection
        items={galleryVideos}
        showFilters={false}
        eyebrow="In Motion"
        heading="Moments Scented by MEHKAM LUXE."
      />

      <PreFooterCTA />
    </PublicShell>
  );
}
