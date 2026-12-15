import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageHero } from "@/components/layout/PageHero";
import { PreFooterCTA } from "@/components/layout/PreFooterCTA";
import { Reveal } from "@/components/layout/Reveal";
import {
  GallerySection,
  type GalleryCardItem,
} from "@/components/public/GallerySection";
import { HERO_MOBILE_IMAGES } from "@/lib/site-defaults";
import { getSiteMedia } from "@/lib/content-service";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "The Story Behind MEHKAM LUXE, transforming celebrations and special occasions through bespoke ambient fragrance.",
  path: "/about-us",
  image: "/images/hero-about-us.jpg",
  imageAlt: "About MEHKAM LUXE perfumery atelier",
});

const ABOUT_VIDEOS: GalleryCardItem[] = [
  {
    id: "about-video-1",
    title: "MEHKAM LUXE Celebration Setup",
    type: "video",
    url: "/videos/about-video-1.mp4",
  },
  {
    id: "about-video-2",
    title: "Signature Venue Diffusion Engineering",
    type: "video",
    url: "/videos/about-video-2.mp4",
  },
  {
    id: "about-video-3",
    title: "MEHKAM LUXE On-Site Fragrance Team",
    type: "video",
    url: "/videos/about-video-3.mp4",
  },
  {
    id: "about-video-4",
    title: "Mandap & Courtyard Scenting",
    type: "video",
    url: "/videos/about-video-4.mp4",
  },
  {
    id: "about-video-5",
    title: "Grand Stage Fragrance Preparation",
    type: "video",
    url: "/videos/about-video-5.mp4",
  },
  {
    id: "about-video-6",
    title: "Live Event Fragrance Execution",
    type: "video",
    url: "/videos/about-video-6.mp4",
  },
  {
    id: "about-video-7",
    title: "Outdoor Walkway Fragrance Diffusion",
    type: "video",
    url: "/videos/about-video-7.mp4",
  },
  {
    id: "about-video-8",
    title: "Sacred Stage & Mandap Scenting",
    type: "video",
    url: "/videos/about-video-8.mp4",
  },
  {
    id: "about-video-9",
    title: "Mobile Diffusion Team in Action",
    type: "video",
    url: "/videos/about-video-9.mp4",
  },
];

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

export default async function AboutUsPage() {
  const siteMedia = await getSiteMedia();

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

      {/* 4. On-Site Fragrance Films — 6-card video grid */}
      <GallerySection
        items={ABOUT_VIDEOS}
        showFilters={false}
        eyebrow="In Motion"
        heading="Moments Scented by MEHKAM LUXE."
      />

      <PreFooterCTA />
    </PublicShell>
  );
}
