import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { PreFooterCTA } from "@/components/layout/PreFooterCTA";
import { Reveal } from "@/components/layout/Reveal";
import { ArchMask } from "@/components/ornaments/ArchMask";
import { HERO_FALLBACK_IMAGES } from "@/lib/site-defaults";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the story, vision, mission, and royal Indian heritage behind MEHKAM LUXE.",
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
        title="The Story Behind MEHKAM LUXE"
        subtitle="Where timeless Indian royal hospitality meets the contemporary art of atmospheric fragrance."
        imageUrl={HERO_FALLBACK_IMAGES.aboutHero}
        framed
      />

      {/* Brand Story */}
      <section className="bg-cream py-16 md:py-36 px-6 lg:px-12">
        <Reveal className="max-w-3xl mx-auto text-center">
          <SectionHeader eyebrow="Our Story" title="Fragrance as an Emotion" />
          <div className="mt-4 space-y-5 text-base text-charcoal/90 leading-relaxed max-w-[65ch] mx-auto">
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

      {/* Vision, Mission, Philosophy */}
      <section className="bg-ivory/55 py-16 md:py-36 px-6 lg:px-12 border-y border-gold/25">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.title} delay={idx * 100} className="h-full">
              <div className="jharokha-card py-10 px-8 text-center flex flex-col items-center h-full">
              <span className="font-accent italic text-lg text-gold-text">
                0{idx + 1}
              </span>
              <h3 className="mt-3 font-display text-3xl text-royal">
                {pillar.title}
              </h3>
              <span className="my-4 h-px w-10 bg-gold/60" />
              <p className="text-sm text-charcoal/85 leading-relaxed">
                {pillar.description}
              </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Split Feature */}
      <section className="bg-cream py-16 md:py-36 px-6 lg:px-12">
        <Reveal className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <ArchMask className="max-w-md aspect-[4/5]">
              <Image
                src="/images/service-weddings.jpg"
                alt="Luxury Indian palace celebration atmosphere"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </ArchMask>
          </div>
          <div className="lg:col-span-7">
            <p className="eyebrow">Begin Your Story</p>
            <h2 className="mt-3 font-display heading-h2 text-royal">
              An atmosphere your guests will remember.
            </h2>
            <p className="mt-5 text-base text-charcoal/85 leading-relaxed max-w-[60ch]">
              Whether you are planning a multi-day palace wedding or an
              executive brand showcase, our team curates every scent detail to
              honour your celebration.
            </p>
            <div className="mt-8">
              <Link href="/contact-us" className="btn-royal">
                Enquire Now
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <PreFooterCTA />
    </PublicShell>
  );
}
