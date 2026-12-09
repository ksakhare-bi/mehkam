import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarCheck,
  Cpu,
  Gem,
  HeartHandshake,
  Sparkles,
} from "lucide-react";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { PreFooterCTA } from "@/components/layout/PreFooterCTA";
import { Reveal } from "@/components/layout/Reveal";
import { HERO_FALLBACK_IMAGES } from "@/lib/site-defaults";

export const metadata: Metadata = {
  title: "Why Choose Us",
  description:
    "The MEHKAM LUXE Difference — premium fragrance selection, modern diffusion solutions, personalised experiences, and attention to every detail.",
  alternates: { canonical: "/why-choose-us" },
};

const KEY_FEATURES = [
  {
    title: "Premium Fragrance Selection",
    description:
      "Every composition is thoughtfully chosen for depth, balance, and gracious hospitality—never harsh or overpowering.",
    Icon: Gem,
  },
  {
    title: "Modern Fragrance Solutions",
    description:
      "Discreet, contemporary diffusion technology designed to complement heritage palaces and modern ballrooms alike.",
    Icon: Cpu,
  },
  {
    title: "Personalised Experiences",
    description:
      "From floral mandaps to executive summits, we tailor the fragrance atmosphere to reflect the identity of your occasion.",
    Icon: HeartHandshake,
  },
  {
    title: "Attention to Every Detail",
    description:
      "Thoughtful planning, punctual coordination with your venue team, and quiet execution from setup to farewell.",
    Icon: Sparkles,
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Understand Your Requirements",
    description:
      "We listen to your event schedule, venue character, guest count, and the atmosphere you envision.",
  },
  {
    step: "02",
    title: "Select Your Fragrance Experience",
    description:
      "Together, we choose from our Floral, Woody, Oriental, Fresh, or Sweet families to match each moment.",
  },
  {
    step: "03",
    title: "Plan the Fragrance Setup",
    description:
      "We coordinate discreet placement and timing with your event planners and venue team.",
  },
  {
    step: "04",
    title: "Experience the Difference",
    description:
      "Walk into a seamlessly scented celebration that leaves a lasting sensory impression on every guest.",
  },
];

export default function WhyChooseUsPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="Why Choose Us"
        title="The MEHKAM LUXE Difference."
        subtitle="Every occasion has its own identity. Its fragrance should be just as special."
        imageUrl={HERO_FALLBACK_IMAGES.whyHero}
      />

      {/* Four Key Features */}
      <section className="bg-cream section-band">
        <div className="max-w-[1280px] mx-auto">
          <SectionHeader
            eyebrow="Our Promise"
            title="Crafted with Poise & Precision"
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {KEY_FEATURES.map(({ title, description, Icon }, idx) => (
              <Reveal key={title} delay={idx * 90} className="h-full">
                <div className="jharokha-card py-10 px-6 text-center flex flex-col items-center h-full">
                <div className="h-14 w-14 rounded-full border border-gold flex items-center justify-center text-royal bg-ivory/40">
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <h3 className="mt-5 font-display text-2xl text-royal">
                  {title}
                </h3>
                <p className="mt-3 text-sm text-charcoal/85 leading-relaxed">
                  {description}
                </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process Stepper (Horizontal desktop / Vertical mobile) */}
      <section className="bg-ivory/55 section-band border-y border-gold/25">
        <div className="max-w-[1280px] mx-auto">
          <SectionHeader
            eyebrow="Our Process"
            title="Four Thoughtful Steps"
            subtitle="A seamless journey from first conversation to unforgettable celebration."
          />

          <div className="relative mt-14">
            {/* Desktop horizontal connecting gold hairline */}
            <div
              className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-px bg-gold/50"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {PROCESS_STEPS.map((item, idx) => (
                <Reveal key={item.step} delay={idx * 90} className="h-full">
                  <div className="relative bg-cream border border-gold/40 p-7 flex flex-col justify-between rounded-[2px] h-full">
                  <div>
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold bg-cream font-accent italic text-xl text-gold-text">
                      {item.step}
                    </div>
                    <h3 className="mt-4 font-display text-2xl text-royal">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm text-charcoal/85 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-gold/25 flex items-center gap-2 text-xs tracking-[0.16em] text-gold-text uppercase">
                    <CalendarCheck className="h-3.5 w-3.5" />
                    <span>MEHKAM LUXE Standard</span>
                  </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Brand Statement */}
      <section className="bg-cream min-h-[60vh] flex items-center justify-center py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="eyebrow">Our Ethos</p>
          <blockquote className="mt-4 font-accent italic text-2xl sm:text-3xl md:text-4xl text-royal leading-relaxed">
            &ldquo;Fragrance is the invisible architecture of a celebration—it
            welcomes your guests before a single word is spoken, and stays with
            them long after they depart.&rdquo;
          </blockquote>
          <div className="mt-9">
            <Link href="/contact-us" className="btn-royal">
              Plan Your Fragrance Experience
            </Link>
          </div>
        </div>
      </section>

      <PreFooterCTA />
    </PublicShell>
  );
}
