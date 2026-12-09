import Link from "next/link";
import { Divider } from "@/components/ornaments/Divider";
import { FloralCorner } from "@/components/ornaments/FloralCorner";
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
    <section className="bg-royal text-cream min-h-[60vh] flex items-center justify-center py-20 md:py-28 px-6 border-t border-gold/30 section-jaali">
      <Reveal className="relative z-10 w-full max-w-3xl mx-auto">
        <div className="text-center gold-border bg-charcoal/35 px-6 sm:px-12 py-12 sm:py-16">
          <FloralCorner
            position="top-left"
            className="absolute top-3 left-3 hidden sm:block"
          />
          <FloralCorner
            position="bottom-right"
            className="absolute bottom-3 right-3 hidden sm:block"
          />
          <Divider light />
          <h2 className="mt-2 font-display heading-h2 text-cream">{heading}</h2>
          <div className="mt-8">
            <Link href={href} className="btn-royal">
              {buttonLabel}
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
