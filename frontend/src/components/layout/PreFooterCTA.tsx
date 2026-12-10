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
    <section className="bg-ivory/75 text-royal py-20 md:py-24 px-6 border-t border-royal/15">
      <Reveal className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="max-w-2xl">
          <p className="eyebrow">MEHKAM LUXE</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold text-royal leading-[1.06] tracking-[-0.015em]">
            {heading}
          </h2>
        </div>
        <Link href={href} className="btn-royal shrink-0 self-start md:self-auto">
          <span>{buttonLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </Reveal>
    </section>
  );
}
