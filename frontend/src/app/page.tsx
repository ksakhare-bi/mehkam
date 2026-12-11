import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { PreFooterCTA } from "@/components/layout/PreFooterCTA";
import { Reveal } from "@/components/layout/Reveal";
import { HeroBackgroundVideo } from "@/components/hero-background-video";
import { HERO_FALLBACK_IMAGES } from "@/lib/site-defaults";
import { getServices } from "@/lib/content-service";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  description:
    "MEHKAM LUXE designs and installs bespoke ambient scenting for wedding venues, corporate events, festivals, and private celebrations across India.",
  path: "/",
  image: "/images/hero-our-services.jpg",
  imageAlt: "MEHKAM LUXE — Where Royal Traditions Meet the Art of Fragrance",
});

const HERO_STRIP_ITEMS = [
  "Hotels",
  "Offices",
  "Showrooms",
  "Retail",
  "Weddings",
  "Corporate Events",
  "Private Celebrations",
];

const SHOWCASE_CARDS = [
  {
    title: "Weddings",
    subtitle: "Ceremonies, receptions and engagements.",
    imageUrl: "/images/wedding-moment-4.jpg",
  },
  {
    title: "Corporate Events",
    subtitle: "Conferences, launches and exhibitions.",
    imageUrl: "/images/corporate-event-1.png",
  },
  {
    title: "Festivals & Celebrations",
    subtitle: "Festive occasions and gatherings.",
    imageUrl: "/images/festivals-celebrations.png",
  },
  {
    title: "Private Parties",
    subtitle: "Birthdays, anniversaries and private dinners.",
    imageUrl: "/images/private-parties.png",
  },
];

const WHY_FEATURES = [
  {
    num: "01",
    title: "Premium Fragrance Selection",
    description:
      "Carefully selected fine fragrances crafted to honour every mood, venue, and occasion.",
  },
  {
    num: "02",
    title: "Modern Fragrance Technology",
    description:
      "Discreet, quiet diffusion solutions that fill architectural spaces with effortless elegance.",
  },
  {
    num: "03",
    title: "Event-Focused Solutions",
    description:
      "Thoughtfully planned around the rhythm, guest flow, and moments of your celebration.",
  },
  {
    num: "04",
    title: "Personalised Experiences",
    description:
      "A bespoke fragrance atmosphere shaped around your story, aesthetic, and hospitality.",
  },
];

const ENVIRONMENTS = [
  {
    num: "01",
    title: "Wedding Entrances",
    description:
      "Greet guests with an inviting veil of Indian florals and warm woods from the first step.",
    imageUrl: "/images/wedding-entrances-2.jpg",
  },
  {
    num: "02",
    title: "Reception Areas",
    description:
      "Refined evening compositions calibrated to linger gracefully across grand halls and lounges.",
    imageUrl: "/images/space-hotels.jpg",
  },
  {
    num: "03",
    title: "Celebration Venues",
    description:
      "Harmonious scent layering tailored for open-air courtyards, mandaps, and heritage spaces.",
    imageUrl: "/images/celebration-menu.jpg",
  },
  {
    num: "04",
    title: "Corporate Spaces",
    description:
      "Crisp, contemporary atmospheres crafted for conferences, launches, and executive gatherings.",
    imageUrl: "/images/space-offices.jpg",
  },
];

const FRAGRANCE_FAMILIES = [
  {
    num: "01",
    name: "Floral",
    notes: "Rose, Jasmine, Lavender",
    idealFor: "Mandaps & Welcome Foyers",
    description:
      "Soft, romantic petals curated for mandaps, welcome foyers, and daytime celebrations.",
    imageUrl: "/images/fragrance-floral.jpg",
  },
  {
    num: "02",
    name: "Woody",
    notes: "Sandalwood, Cedarwood",
    idealFor: "Heritage Halls & Lounges",
    description:
      "Grounding, regal warmth suited for heritage halls, lounges, and executive spaces.",
    imageUrl: "/images/fragrance-woody.jpg",
  },
  {
    num: "03",
    name: "Oriental",
    notes: "Oud, Amber, Musk",
    idealFor: "Receptions & Festive Galas",
    description:
      "Opulent evening depth designed for receptions, sangeets, and festive galas.",
    imageUrl: "/images/fragrance-oriental.jpg",
  },
  {
    num: "04",
    name: "Fresh",
    notes: "Citrus, Green Tea, Aquatic",
    idealFor: "Corporate Summits & Launches",
    description:
      "Crisp, uplifting clarity ideal for corporate summits, showrooms, and day events.",
    imageUrl: "/images/fragrance-fresh.jpg",
  },
  {
    num: "05",
    name: "Sweet",
    notes: "Vanilla, Caramel, Warm Spices",
    idealFor: "Private Soirées & Dinners",
    description:
      "Inviting celebratory warmth for private soirées and intimate winter gatherings.",
    imageUrl: "/images/fragrance-sweet.jpg",
  },
];

export default async function HomePage() {
  const services = await getServices();

  return (
    <PublicShell>
      {/* Section 1: Full-Height Left-Aligned Editorial Hero + Bottom Strip */}
      <section className="relative min-h-[100svh] pt-20 md:pt-24 flex flex-col justify-between overflow-hidden bg-charcoal text-cream">
        <HeroBackgroundVideo
          videoSrc="/images/hero-video.mp4"
          fallbackSrc={HERO_FALLBACK_IMAGES.homeHero}
          fallbackAlt="Luxury architectural corporate and hospitality venue"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/25"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 py-20 md:py-24 md:pt-36 my-auto animate-rise">
          <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-gold-light mb-5">
            Luxury Fragrance House · India
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06] tracking-[-0.02em] max-w-4xl text-cream">
            Where Royal Traditions
            <br className="hidden sm:inline" /> Meet the Art of{" "}
            <em className="italic font-normal text-gold-light">Fragrance.</em>
          </h1>
          <p className="mt-6 text-base sm:text-[17px] font-light leading-[1.65] max-w-xl text-cream/85">
            We design and install bespoke ambient scenting for wedding venues,
            corporate events, and private celebrations, transforming every hall
            and courtyard without smoke or visible equipment.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/our-services"
              className="btn-gold-outline !border-cream/80 !text-cream hover:!bg-cream hover:!text-charcoal !px-5 sm:!px-8"
            >
              Explore Our Services
            </Link>
            <Link
              href="/contact-us"
              className="btn-royal !bg-cream !border-cream !text-charcoal hover:!bg-gold hover:!border-gold"
            >
              Enquire Now
            </Link>
          </div>
        </div>

        {/* Hero Bottom Strip */}
        <div className="hidden lg:block relative z-10 max-w-7xl w-full mx-auto px-6 pb-8">
          <div className="border-t border-cream/20 pt-5 flex flex-wrap justify-between gap-x-8 gap-y-2 text-[10.5px] uppercase tracking-[0.26em] text-cream/65">
            {HERO_STRIP_ITEMS.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Asymmetric 2-Column Interactive Rows (Our Services / Signature Experiences) */}
      <section className="bg-cream py-12 md:py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Bespoke Services</p>
            <h2 className="mt-2 font-display text-4xl md:text-5xl text-royal leading-[1.05] tracking-[-0.015em]">
              Our Signature Experiences
            </h2>
            <p className="mt-4 text-[16px] text-charcoal/75 font-normal leading-[1.65]">
              Beyond retail perfume bottles, we deliver complete venue scenting
              on-site. We pair fine fragrances with discreet micro-diffusion,
              handling setup and calibration before your first guest arrives.
            </p>
          </Reveal>

          <div className="lg:col-span-8 border-t border-royal/15">
            {services.slice(0, 4).map((service, idx) => (
              <Reveal key={service.id} delay={idx * 70}>
                <Link
                  href={`/our-services#${service.slug}`}
                  className="group grid grid-cols-1 sm:grid-cols-[3.5rem_1fr_1.3fr_auto] gap-2 sm:gap-0 py-4 sm:py-8 border-b border-royal/15 items-start transition-colors duration-300 hover:bg-ivory/40 px-2 sm:px-3 sm:-mx-3"
                >
                  <span className="font-sans text-base tabular-nums tracking-[0.2em] text-gold-text pt-1.5">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-royal group-hover:text-gold-text transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-base text-charcoal/75 font-medium leading-relaxed">
                    {service.shortDescription}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.2em] text-royal group-hover:text-gold-text transition-colors pt-4 sm:pt-1">
                    <span className="sm:hidden">Discover More</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: 50/50 Full-Bleed Split (The Essence of MEHKAM LUXE) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[640px]">
        <div className="relative min-h-[380px] lg:min-h-[540px] bg-ivory">
          <Image
            src="/images/essence-mehkam.jpg"
            alt="The Essence of MEHKAM LUXE"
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
            <p className="eyebrow">Brand Introduction</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-royal leading-[1.06] tracking-[-0.015em]">
              The Essence of MEHKAM LUXE
            </h2>
            <p className="mt-6 text-[15px] text-charcoal/80 font-normal leading-[1.7]">
              MEHKAM LUXE is a luxury event fragrance experience company that
              brings together carefully selected fragrances and modern fragrance
              diffusion solutions to create memorable atmospheres.
            </p>
            <div className="mt-8">
              <Link
                href="/about-us"
                className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-royal border-b border-gold pb-1.5 hover:text-gold-text transition-colors"
              >
                <span>Our Story</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 4: Why MEHKAM LUXE (Columns with thin vertical dividers) */}
      <section className="bg-cream py-20 md:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="eyebrow">Why MEHKAM LUXE</p>
            <h2 className="mt-3 font-display text-4xl md:text-[3.25rem] text-royal leading-[1.08]">
              The MEHKAM LUXE Difference
            </h2>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-royal/15 border-y border-royal/15">
            {WHY_FEATURES.map((item, idx) => (
              <Reveal key={item.num} delay={idx * 80} className="p-8 lg:px-10">
                <span className="text-xs tabular-nums tracking-[0.2em] text-gold-text">
                  {item.num}
                </span>
                <h3 className="mt-4 font-display text-2xl text-royal">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-charcoal/75 font-normal leading-relaxed">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/why-choose-us"
              className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-royal border-b border-gold pb-1.5 hover:text-gold-text transition-colors"
            >
              <span>Why Choose Us</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 5: Dark Charcoal Gallery & Occasions Grid */}
      <section className="bg-charcoal text-cream py-24 md:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <p className="eyebrow-light">Celebrations</p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl text-cream leading-[1.08]">
                Moments in Fragrance
              </h2>
            </div>
            <Link
              href="/our-services"
              className="inline-flex items-center gap-2 text-[11px] font-normal uppercase tracking-[0.24em] text-cream border-b border-gold pb-1.5 hover:text-gold transition-colors self-start sm:self-auto"
            >
              <span>Explore Services</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SHOWCASE_CARDS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 70}>
                <Link href="/our-services" className="group block">
                  <div className="relative h-[240px] sm:h-[260px] w-full overflow-hidden bg-royal/20 ring-1 ring-inset ring-cream/10">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-cream group-hover:text-gold-light transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-ivory font-light">
                    {item.subtitle}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Our Fragrance Experiences + Fragrance Collection */}
      <section className="bg-cream py-20 md:py-28 px-6">
        <div className="max-w-7xl mx-auto space-y-24">
          {/* Our Fragrance Experiences */}
          <div>
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="eyebrow">Curated Environments</p>
                <h2 className="mt-3 font-display text-4xl md:text-[3.25rem] text-royal leading-[1.08] tracking-[-0.015em]">
                  Our Fragrance Experiences
                </h2>
                <p className="mt-4 text-[15px] text-charcoal/75 font-light leading-relaxed max-w-xl">
                  Every architectural zone carries its own rhythm and guest
                  flow. Our scent compositions are calibrated to each threshold.
                </p>
              </div>
              <Link
                href="/fragrance-experiences"
                className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-royal border-b border-gold pb-1.5 hover:text-gold-text transition-colors self-start md:self-auto"
              >
                <span>Explore Experiences</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {ENVIRONMENTS.map((env, idx) => (
                <Reveal key={env.num} delay={idx * 80}>
                  <Link
                    href="/fragrance-experiences"
                    className="group grid grid-cols-1 sm:grid-cols-5 h-full bg-ivory/45 border border-royal/15 hover:border-gold/80 transition-all duration-500 overflow-hidden"
                  >
                    <div className="relative sm:col-span-2 h-[240px] sm:h-full sm:min-h-[260px] overflow-hidden bg-charcoal/10">
                      <Image
                        src={env.imageUrl}
                        alt={env.title}
                        fill
                        className="object-cover transition-transform duration-700 ease-out"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 22vw"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="sm:col-span-3 flex flex-col justify-between p-5 sm:p-6">
                      <div>
                        <h3 className="font-display text-2xl sm:text-[1.65rem] font-semibold text-royal group-hover:text-gold-text transition-colors duration-300 leading-tight">
                          {env.title}
                        </h3>
                        <p className="mt-2 text-sm text-charcoal/75 font-normal leading-relaxed">
                          {env.description}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-royal/10 flex items-center justify-between text-[10.5px] uppercase tracking-[0.22em] text-royal/80 group-hover:text-gold-text transition-colors">
                        <span>Discover Space</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Fragrance Collection */}
          <div className="border-t border-royal/15 pt-20">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="eyebrow">Olfactory Families</p>
                <h2 className="mt-3 font-display text-4xl md:text-[3.25rem] text-royal leading-[1.08] tracking-[-0.015em]">
                  Fragrance Collection
                </h2>
                <p className="mt-4 text-[15px] text-charcoal/75 font-light leading-relaxed max-w-xl">
                  Five signature olfactory families composed with pure
                  botanicals, aged woods, and warm resins.
                </p>
              </div>
              <Link
                href="/fragrance-experiences"
                className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-royal border-b border-gold pb-1.5 hover:text-gold-text transition-colors self-start md:self-auto"
              >
                <span>Explore Experiences</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {FRAGRANCE_FAMILIES.map((fam, idx) => (
                <Reveal key={fam.num} delay={idx * 70}>
                  <Link
                    href="/fragrance-experiences"
                    className="group flex flex-col h-full bg-ivory/40 border border-royal/15 hover:border-gold/80 transition-all duration-500"
                  >
                    <div className="relative h-[240px] sm:h-[260px] w-full overflow-hidden bg-charcoal/10">
                      <Image
                        src={fam.imageUrl}
                        alt={`${fam.name} fragrance family`}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                      <p className="absolute bottom-3 left-3 right-3 text-[10.5px] uppercase tracking-[0.16em] text-ivory/95 font-medium">
                        {fam.notes}
                      </p>
                    </div>

                    <div className="flex flex-col flex-1 justify-between p-5">
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-royal group-hover:text-gold-text transition-colors duration-300">
                          {fam.name}
                        </h3>
                        <p className="mt-1 text-[10.5px] uppercase tracking-[0.14em] text-gold-text font-medium">
                          {fam.idealFor}
                        </p>
                        <p className="mt-2 text-xs text-charcoal/75 font-normal leading-relaxed">
                          {fam.description}
                        </p>
                      </div>
                      <div className="mt-5 pt-3 border-t border-royal/10 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-royal/80 group-hover:text-gold-text transition-colors">
                        <span>Explore Family</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Bottom Warm Ivory Horizontal CTA Band */}
      <PreFooterCTA />
    </PublicShell>
  );
}
