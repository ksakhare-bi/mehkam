import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { PreFooterCTA } from "@/components/layout/PreFooterCTA";
import { HERO_FALLBACK_IMAGES } from "@/lib/site-defaults";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the story, vision, mission, and royal Indian heritage behind MEHKAM LUXE.",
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

export default function AboutPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="About Us"
        title="The Story Behind MEHKAM LUXE"
        subtitle="Where timeless Indian royal hospitality meets the contemporary art of atmospheric fragrance."
        imageUrl={HERO_FALLBACK_IMAGES.aboutHero}
        framed
      />

      {/* Brand Story */}
      <section className="jali-bg-light py-20 md:py-28 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <SectionHeader
            eyebrow="Our Story"
            title="Fragrance as an Emotion"
          />
          <div className="mt-4 space-y-6 text-sm md:text-base text-charcoal/85 leading-relaxed font-light">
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
        </div>
      </section>

      {/* Vision, Mission, Philosophy */}
      <section className="bg-ivory/50 py-20 md:py-24 px-6 border-y border-gold/25">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {PILLARS.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="jharokha-card rounded-t-full pt-14 pb-10 px-8 text-center flex flex-col items-center"
            >
              <span className="eyebrow">0{idx + 1}</span>
              <h3 className="mt-3 font-display text-3xl text-royal">
                {pillar.title}
              </h3>
              <span className="my-4 h-px w-10 bg-gold/60" />
              <p className="text-sm text-charcoal/80 leading-relaxed font-light">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Split Feature */}
      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative min-h-[420px] bg-charcoal">
          <Image
            src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=80"
            alt="Luxury Indian celebration decor and lighting"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="bg-ivory/80 flex items-center px-8 sm:px-14 lg:px-20 py-16 md:py-24">
          <div className="max-w-lg">
            <p className="eyebrow">Begin Your Story</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl text-royal leading-[1.1]">
              An atmosphere your guests will remember.
            </h2>
            <p className="mt-5 text-sm md:text-base text-charcoal/80 leading-relaxed font-light">
              Whether you are planning a multi-day palace wedding or an
              executive brand showcase, our team curates every scent detail to
              honour your celebration.
            </p>
            <div className="mt-8">
              <Link href="/contact" className="btn-royal">
                Enquire Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PreFooterCTA />
    </PublicShell>
  );
}
