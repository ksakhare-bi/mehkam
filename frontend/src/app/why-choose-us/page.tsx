import type { Metadata } from "next";
import {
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
import { HERO_FALLBACK_IMAGES } from "@/lib/site-defaults";

export const metadata: Metadata = {
  title: "Why Choose Us",
  description:
    "The MEHKAM LUXE Difference — premium fragrance selection, modern fragrance solutions, personalised experiences, and attention to every detail.",
  alternates: { canonical: "/why-choose-us" },
};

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

export default function WhyChooseUsPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="Why Choose Us"
        title="The MEHKAM LUXE Difference."
        subtitle="Every occasion has its own identity. We believe its fragrance should be just as special."
        imageUrl={HERO_FALLBACK_IMAGES.whyHero}
      />

      {/* Our Promise — 3x2 Hairline Grid (no outer box border, matching reference) */}
      <section className="bg-cream py-20 md:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <p className="eyebrow">Our Promise</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl text-royal">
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
                <h3 className="mt-5 font-display text-2xl text-royal">
                  {title}
                </h3>
                <p className="mt-3 text-sm text-charcoal/80 font-light leading-relaxed">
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
            <h2 className="mt-3 font-display text-4xl md:text-5xl text-royal">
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
                <span className="text-xs tracking-[0.22em] text-gold-text">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-2xl text-royal">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-charcoal/80 font-light leading-relaxed">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PreFooterCTA />
    </PublicShell>
  );
}
