import Link from "next/link";
import { DiamondDivider } from "./DiamondDivider";

interface PreFooterCTAProps {
  heading?: string;
  buttonLabel?: string;
  href?: string;
}

export function PreFooterCTA({
  heading = "Let Every Celebration Leave a Lasting Impression.",
  buttonLabel = "Let's Connect",
  href = "/contact",
}: PreFooterCTAProps) {
  return (
    <section className="jali-bg-dark text-cream py-20 md:py-24 px-6 border-t border-gold/30">
      <div className="max-w-3xl mx-auto text-center">
        <DiamondDivider light />
        <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl leading-[1.15] text-cream">
          {heading}
        </h2>
        <div className="mt-8">
          <Link href={href} className="btn-gold-outline">
            {buttonLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
