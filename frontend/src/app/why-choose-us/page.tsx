import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CalendarCheck,
  Cpu,
  Gem,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Timer,
  VolumeX,
  Wrench,
} from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageHero } from "@/components/layout/PageHero";
import { PreFooterCTA } from "@/components/layout/PreFooterCTA";
import { Reveal } from "@/components/layout/Reveal";
import { HoverSwapImage } from "@/components/public/HoverSwapImage";
import { MistStream } from "@/components/public/MistStream";
import { SprayImage } from "@/components/public/SprayImage";
import { HERO_MOBILE_IMAGES } from "@/lib/site-defaults";
import { getSiteMedia } from "@/lib/content-service";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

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

const DIFFUSION_TECH = [
  {
    step: "01",
    tag: "On-Site Diffusion",
    title: "Electric Motorized Spraying Technology",
    description:
      "Our trained crew operates dedicated high-efficiency motorized electric misting sprayers that atomize pure essential diffuser oils into an ultra-fine, dry, hovering micro-mist.",
    imageUrl: "/images/tech-sprayer.jpg",
    hoverImageUrl:
      "https://images.unsplash.com/photo-1658885333275-6c80457cf6d4?auto=format&fit=crop&w=900&q=80",
  },
  {
    step: "02",
    tag: "Longevity",
    title: "4 to 5 Hours Long-Lasting Aroma",
    description:
      "Micro-nebulized particles stay suspended in the air for 4–5 hours, delivering continuous, natural scent throughout your celebration without fading.",
    imageUrl: "/images/tech-long-lasting.jpg",
    hoverImageUrl:
      "https://images.unsplash.com/photo-1684039568465-24c31d0cc80f?auto=format&fit=crop&w=900&q=80",
  },
  {
    step: "03",
    tag: "Pure Formulation",
    title: "Zero Added Alcohol & No Aerosols",
    description:
      "Pure natural oil-based diffusion ensures botanical oils never degrade. Entirely non-toxic, non-sticky, safe for guests, and free of synthetic aerosols or propellants.",
    imageUrl: "/images/tech-zero-alcohol.jpg",
    hoverImageUrl:
      "https://images.unsplash.com/photo-1552017650-c117c3535f68?auto=format&fit=crop&w=900&q=80",
  },
  {
    step: "04",
    tag: "Architecture",
    title: "Full Venue Coverage",
    description:
      "Designed for high-ceiling banquet halls, open lawns, wedding mandaps, entrance tunnels, and VIP lounges.",
    imageUrl: "/images/tech-full-venue.jpg",
    hoverImageUrl:
      "https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?auto=format&fit=crop&w=900&q=80",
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

      {/* Our Technology — How We Scent Your Celebrations */}
      <section className="bg-ivory/50 py-20 md:py-24 px-6 border-t border-royal/15">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <p className="eyebrow">Our Technology</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold text-royal leading-[1.06] tracking-[-0.015em]">
              How We Scent Your Celebrations
            </h2>
            <p className="mt-4 text-sm text-charcoal/75 leading-relaxed">
              Advanced Electric Motor Sprayer Technology &amp; On-Site Diffusion
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {DIFFUSION_TECH.map(({ step, tag, title, description, imageUrl, hoverImageUrl }, idx) => (
              <Reveal
                key={title}
                delay={idx * 70}
                className="group grid grid-cols-1 sm:grid-cols-12 overflow-hidden rounded-xl border border-royal/15 bg-cream shadow-[0_18px_45px_-28px_rgba(73,49,58,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/60"
              >
                <div className="relative sm:col-span-5 min-h-[220px] sm:min-h-[250px] overflow-hidden bg-charcoal">
                  <HoverSwapImage
                    src={imageUrl}
                    hoverSrc={hoverImageUrl}
                    alt={title}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 42vw, 22vw"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20 pointer-events-none"
                    aria-hidden="true"
                  />
                  <MistStream
                    onHoverOnly
                    maxHoverMs={2000}
                    origin={[0.5, 0.5]}
                    angle={-Math.PI / 2}
                    spread={Math.PI}
                    power={0.35}
                    className="z-10 opacity-50"
                  />
                </div>

                <div className="sm:col-span-7 p-7 sm:p-8 flex flex-col justify-center">
                  <p className="text-[10.5px] font-medium uppercase tracking-[0.22em] text-gold-text">
                    {tag}
                  </p>
                  <h3 className="mt-2 font-display text-2xl sm:text-[26px] font-semibold text-royal leading-[1.15]">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm text-charcoal/75 leading-[1.7] font-normal">
                    {description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-y border-royal/15 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-gold-text">
            <span>Safe for Guests</span>
            <span aria-hidden="true" className="text-royal/30">·</span>
            <span>Non-Staining</span>
            <span aria-hidden="true" className="text-royal/30">·</span>
            <span>Eco-Friendly</span>
            <span aria-hidden="true" className="text-royal/30">·</span>
            <span>Botanical Formulation</span>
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

      {/* Venue & Safety Assurances — Modern Asymmetric Bento Grid */}
      <section className="bg-cream py-20 md:py-24 px-6 border-t border-royal/15">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="eyebrow">Safety &amp; Standards</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold text-royal leading-[1.06] tracking-[-0.015em]">
              Built for Heritage Venues &amp; Guests.
            </h2>
            <p className="mt-4 text-sm text-charcoal/75 leading-[1.7] font-normal">
              Every installation meets strict hospitality, fabric-safety, and
              international fragrance standards—so planners and hosts have
              complete peace of mind.
            </p>
            <div className="mt-7 inline-flex items-center gap-3 rounded-full border border-gold/45 bg-transparent px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-royal">
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
              <span>IFRA Compliant · Zero Residue</span>
            </div>
          </Reveal>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                tag: "Zero Residue",
                title: "Decor & Fabric Safe",
                description:
                  "Dry micro-mist technology leaves zero oil marks on florals, drapery, marble, or couture attire.",
                imageUrl:
                  "https://images.unsplash.com/photo-1615919737249-965d68c7e439?auto=format&fit=crop&w=900&q=80",
                hoverImageUrl:
                  "https://images.unsplash.com/photo-1585768750637-ada36319a484?auto=format&fit=crop&w=900&q=80",
                Icon: ShieldCheck,
              },
              {
                tag: "Whisper Quiet",
                title: "Discreet Placement",
                description:
                  "Compact diffusers tuck seamlessly behind floral arrangements and architectural pillars.",
                imageUrl: "/images/wedding-entrances-2.jpg",
                hoverImageUrl:
                  "https://images.unsplash.com/photo-1587271636175-90d58cdad458?auto=format&fit=crop&w=900&q=80",
                Icon: VolumeX,
              },
              {
                tag: "IFRA Standards",
                title: "Guest-Friendly Purity",
                description:
                  "Crafted to international fine-fragrance safety standards for comfortable all-evening hospitality.",
                imageUrl:
                  "https://images.unsplash.com/photo-1608571423539-e951b9b3871e?auto=format&fit=crop&w=900&q=80",
                hoverImageUrl:
                  "https://images.unsplash.com/photo-1733660227168-444e3c751a1e?auto=format&fit=crop&w=900&q=80",
                Icon: Award,
              },
              {
                tag: "Precision Timing",
                title: "All-Event Longevity",
                description:
                  "Calibrated diffusion cycles maintain a steady, balanced scent from guest arrival to final farewell.",
                imageUrl:
                  "https://images.unsplash.com/photo-1512917860049-18d416baa831?auto=format&fit=crop&w=900&q=80",
                hoverImageUrl:
                  "https://images.unsplash.com/photo-1770217535698-dd125e5d36c5?auto=format&fit=crop&w=900&q=80",
                Icon: Timer,
              },
            ].map(({ tag, title, description, imageUrl, hoverImageUrl, Icon }, idx) => (
              <Reveal
                key={title}
                delay={idx * 70}
                className="group overflow-hidden rounded-xl border border-royal/15 bg-white/90 shadow-[0_14px_34px_-22px_rgba(73,49,58,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/70 hover:shadow-[0_22px_45px_-20px_rgba(107,39,55,0.25)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal">
                  <SprayImage
                    images={[imageUrl, hoverImageUrl]}
                    alt={title}
                    delay={idx * 900}
                    origin={[0, 0]}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                </div>

                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <div className="grid h-9 w-9 place-items-center rounded-xl border border-gold/45 bg-transparent text-royal">
                      <Icon className="h-4 w-4" strokeWidth={1.6} />
                    </div>
                    <span className="text-[10.5px] font-medium uppercase tracking-[0.2em] text-gold-text">
                      {tag}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-semibold text-royal">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm text-charcoal/80 font-normal leading-[1.7]">
                    {description}
                  </p>
                  <div
                    className="mt-4 h-0.5 w-8 bg-gold/60 transition-all duration-500 group-hover:w-16 group-hover:bg-gold"
                    aria-hidden="true"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PreFooterCTA />
    </PublicShell>
  );
}
