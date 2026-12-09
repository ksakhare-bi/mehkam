import Image from "next/image";
import Link from "next/link";
import {
  CalendarCheck,
  Cpu,
  Flower2,
  Gem,
  HeartHandshake,
  Sparkles,
  Trees,
  Waves,
  Flame,
  Candy,
} from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { PreFooterCTA } from "@/components/layout/PreFooterCTA";
import { HERO_FALLBACK_IMAGES } from "@/lib/site-defaults";
import {
  getGalleryItems,
  getServices,
} from "@/lib/content-service";

export const dynamic = "force-dynamic";

const ENVIRONMENT_HIGHLIGHTS = [
  {
    title: "Wedding Entrances & Foyers",
    description:
      "Greet guests with an inviting veil of Indian florals and warm woods from the moment they step into the celebration.",
  },
  {
    title: "Reception & Banquet Halls",
    description:
      "Refined evening compositions calibrated to linger gracefully across grand chandeliers, dining tables, and lounges.",
  },
  {
    title: "Mandaps & Celebration Venues",
    description:
      "Sacred mogra, rose, and sandalwood notes that elevate open-air courtyards and heritage palace architecture.",
  },
  {
    title: "Corporate & Gallery Spaces",
    description:
      "Crisp, contemporary atmospheres crafted for luxury product launches, executive summits, and brand exhibitions.",
  },
];

const FRAGRANCE_FAMILIES = [
  {
    name: "Floral",
    notes: "Rose · Jasmine · Lavender",
    description: "Romantic, timeless petals tailored for mandaps and welcome foyers.",
    Icon: Flower2,
  },
  {
    name: "Woody",
    notes: "Sandalwood · Cedarwood",
    description: "Grounding, regal warmth suited for heritage halls and lounges.",
    Icon: Trees,
  },
  {
    name: "Oriental",
    notes: "Oud · Amber · Musk",
    description: "Opulent evening depth for receptions, sangeets, and festive galas.",
    Icon: Flame,
  },
  {
    name: "Fresh",
    notes: "Citrus · Green Tea · Aquatic",
    description: "Airy, uplifting clarity ideal for corporate summits and day events.",
    Icon: Waves,
  },
  {
    name: "Sweet",
    notes: "Vanilla · Caramel · Warm Spices",
    description: "Inviting celebratory warmth for private soirées and winter gatherings.",
    Icon: Candy,
  },
];

const WHY_FEATURES = [
  {
    title: "Premium Fragrance Selection",
    description:
      "Carefully curated fine fragrances selected to honour every mood, venue, and occasion.",
    Icon: Gem,
  },
  {
    title: "Modern Fragrance Technology",
    description:
      "Discreet, quiet diffusion solutions that fill architectural spaces with effortless elegance.",
    Icon: Cpu,
  },
  {
    title: "Event-Focused Solutions",
    description:
      "Thoughtfully planned around the rhythm, guest flow, and moments of your celebration.",
    Icon: CalendarCheck,
  },
  {
    title: "Personalised Experiences",
    description:
      "A bespoke fragrance atmosphere shaped around your story, aesthetic, and hospitality.",
    Icon: HeartHandshake,
  },
];

export default async function HomePage() {
  const [services, gallery] = await Promise.all([
    getServices(),
    getGalleryItems(),
  ]);
  const previewGallery = gallery.slice(0, 4);

  return (
    <PublicShell>
      {/* Section 1: Hero Banner */}
      <section className="relative min-h-[82vh] flex items-center justify-center overflow-hidden bg-charcoal text-cream">
        <Image
          src={HERO_FALLBACK_IMAGES.homeHero}
          alt="Royal Indian palace wedding celebration"
          fill
          priority
          className="object-cover object-center opacity-55"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-royal/45 to-charcoal/85"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-5xl mx-auto px-6 py-24 text-center animate-rise">
          <p className="eyebrow text-gold">Luxury Fragrance House · India</p>
          <h1 className="mt-5 font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.03] text-cream">
            Where Royal Traditions Meet the Art of{" "}
            <span className="font-accent italic text-gold">Fragrance.</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-sm sm:text-base text-ivory/90 font-light leading-relaxed">
            Creating extraordinary fragrance experiences for weddings,
            celebrations and special occasions.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/services" className="btn-gold-outline">
              Explore Our Services
            </Link>
            <Link href="/contact" className="btn-royal border-gold/50">
              Enquire Now
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2: Brand Introduction */}
      <section className="jali-bg-light py-20 md:py-28 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="arch-frame w-full max-w-md aspect-[4/5] overflow-hidden bg-ivory">
              <Image
                src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80"
                alt="Traditional Indian royal celebration atmosphere"
                fill
                className="object-cover rounded-t-full"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="Our Essence"
              title="The Essence of MEHKAM LUXE"
              align="left"
            />
            <div className="space-y-4 text-sm md:text-base text-charcoal/85 leading-relaxed font-light max-w-xl">
              <p>
                MEHKAM LUXE is a luxury event fragrance experience company that
                brings together carefully selected fine fragrances and modern
                fragrance diffusion solutions to create memorable atmospheres.
              </p>
              <p>
                Rooted in India&apos;s timeless royal hospitality and crafted with
                contemporary precision, we transform venues into sensory
                landmarks—ensuring every celebration lingers in memory long
                after the final toast.
              </p>
            </div>
            <div className="mt-8">
              <Link href="/about" className="btn-dark-outline">
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Signature Experiences */}
      <section className="bg-ivory/45 py-20 md:py-28 px-6 border-y border-gold/25">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Signature Experiences"
            title="Crafted for Every Occasion"
            subtitle="Thoughtfully designed fragrance atmospheres for India's most cherished gatherings."
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.slice(0, 4).map((service) => (
              <article
                key={service.id}
                className="jharokha-card flex flex-col overflow-hidden p-4"
              >
                <div className="relative w-full aspect-[4/5] overflow-hidden rounded-t-full bg-ivory">
                  <Image
                    src={service.imageUrl}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="pt-6 pb-2 px-2 flex-1 flex flex-col text-center">
                  <h3 className="font-display text-2xl text-royal">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-xs text-charcoal/75 leading-relaxed flex-1">
                    {service.shortDescription}
                  </p>
                  <div className="mt-5">
                    <Link
                      href={`/services#${service.slug}`}
                      className="inline-block text-[11px] font-medium uppercase tracking-[0.22em] text-royal border-b border-gold pb-1 hover:text-gold transition-colors"
                    >
                      Discover More
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Our Fragrance Experiences */}
      <section className="jali-bg-dark text-cream py-20 md:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Atmospheric Design"
            title="Our Fragrance Experiences"
            subtitle="Discover how thoughtfully curated scent transforms every threshold and gathering space."
            light
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ENVIRONMENT_HIGHLIGHTS.map((item, idx) => (
              <div
                key={item.title}
                className="border border-gold/30 bg-charcoal/40 p-7 flex flex-col justify-between hover:border-gold transition-colors"
              >
                <div>
                  <span className="text-[11px] tracking-[0.25em] text-gold uppercase">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-display text-2xl text-cream">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-xs text-ivory/80 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-gold/20 flex items-center gap-2 text-[10px] tracking-[0.2em] text-gold uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Bespoke Zoning</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/fragrance-experiences" className="btn-gold-outline">
              Explore Experiences
            </Link>
          </div>
        </div>
      </section>

      {/* Section 5: Fragrance Collection */}
      <section className="jali-bg-light py-20 md:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Fragrance Collection"
            title="Five Signature Scent Families"
            subtitle="From sacred Indian florals to opulent oud and crisp contemporary greens."
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {FRAGRANCE_FAMILIES.map(({ name, notes, description, Icon }) => (
              <Link
                key={name}
                href={`/fragrance-collection?family=${encodeURIComponent(name)}`}
                className="jharokha-card p-6 text-center flex flex-col items-center group"
              >
                <div className="h-12 w-12 rounded-full border border-gold/60 flex items-center justify-center text-royal group-hover:bg-royal group-hover:text-cream transition-colors">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <h3 className="mt-4 font-display text-2xl text-royal">
                  {name}
                </h3>
                <p className="mt-1 text-[10.5px] uppercase tracking-[0.18em] text-gold">
                  {notes}
                </p>
                <p className="mt-3 text-xs text-charcoal/75 leading-relaxed">
                  {description}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/fragrance-collection" className="btn-dark-outline">
              Explore Fragrance Collection
            </Link>
          </div>
        </div>
      </section>

      {/* Section 6: Why MEHKAM LUXE */}
      <section className="bg-cream py-20 md:py-24 px-6 border-t border-gold/25">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Why MEHKAM LUXE"
            title="The Art of Atmosphere"
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WHY_FEATURES.map(({ title, description, Icon }) => (
              <div key={title} className="text-center px-3">
                <div className="mx-auto h-14 w-14 rounded-full border border-gold/70 flex items-center justify-center text-royal bg-ivory/40">
                  <Icon className="h-6 w-6" strokeWidth={1.4} />
                </div>
                <h3 className="mt-5 font-display text-2xl text-royal">
                  {title}
                </h3>
                <p className="mt-2.5 text-xs text-charcoal/75 leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/why-choose-us" className="btn-dark-outline">
              Why Choose Us
            </Link>
          </div>
        </div>
      </section>

      {/* Section 7: Gallery Preview */}
      <section className="bg-ivory/70 py-20 md:py-28 px-6 border-t border-gold/25">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Gallery"
            title="Moments in Fragrance"
            subtitle="Selected celebrations and discreet fragrance installations."
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {previewGallery.map((item) => (
              <Link
                key={item.id}
                href="/gallery"
                className="group relative aspect-[3/4] overflow-hidden border border-gold/30 bg-charcoal"
              >
                <Image
                  src={item.mediaUrl}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <div className="absolute bottom-0 inset-x-0 p-5 text-cream">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-xl">{item.title}</h3>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/gallery" className="btn-dark-outline">
              View Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* Section 8: Final CTA */}
      <PreFooterCTA />
    </PublicShell>
  );
}
