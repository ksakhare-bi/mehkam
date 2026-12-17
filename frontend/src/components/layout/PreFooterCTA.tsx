import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/layout/Reveal";

interface PreFooterCTAProps {
  heading?: string;
  buttonLabel?: string;
  href?: string;
}

export function PreFooterCTA({
  heading = "Let Every Celebration Leave a Lasting Impression.",
  buttonLabel = "Let's Connect",
  href = "/contact-us",
}: PreFooterCTAProps) {
  return (
    <section className="relative overflow-hidden bg-charcoal text-cream py-20 md:py-24 px-6 border-t border-gold/25">
      <div
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />
      <Reveal className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8 rounded-2xl border border-gold/25 bg-white/[0.03] p-8 sm:p-12 backdrop-blur-sm">
        <div className="max-w-2xl">
          <p className="eyebrow-light">MEHKAM LUXE</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold text-cream leading-[1.06] tracking-[-0.015em]">
            {heading}
          </h2>
          <p className="mt-3 text-sm text-ivory/80 font-normal leading-relaxed max-w-xl">
            Share your venue, guest flow, and celebration dates, and our
            fragrance concierge will curate a bespoke scent plan within 24
            hours.
          </p>
        </div>
        <Link
          href={href}
          className="group inline-flex items-center justify-center gap-3 shrink-0 self-start md:self-auto rounded-full bg-gray-100 px-8 py-4 text-[11.5px] font-semibold uppercase tracking-[0.22em] text-black shadow-[0_14px_32px_-10px_rgba(255,255,255,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-cream hover:text-royal hover:shadow-[0_18px_38px_-10px_rgba(255,255,255,0.5)] active:scale-[0.98]"
        >
          <span className="font-bold">{buttonLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </Reveal>
    </section>
  );
}
