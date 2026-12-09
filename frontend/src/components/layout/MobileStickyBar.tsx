"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";

/**
 * Persistent mobile bottom CTA bar (Enquire Now + WhatsApp), hidden on Contact Us.
 */
export function MobileStickyBar({
  whatsappNumber,
}: {
  whatsappNumber: string;
}) {
  const pathname = usePathname();
  if (pathname.startsWith("/contact")) {
    return null;
  }

  const cleanWa = whatsappNumber.replace(/\D/g, "") || "919820000000";
  const waHref = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    "Hello MEHKAM LUXE, I'd like to enquire about an event fragrance experience."
  )}`;

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-charcoal/95 backdrop-blur-md border-t border-gold/40 px-4 py-2.5 flex items-center gap-3">
      <Link href="/contact-us" className="btn-royal flex-1 !py-3">
        Enquire Now
      </Link>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="min-h-[44px] min-w-[44px] flex items-center justify-center border border-gold text-gold hover:bg-gold hover:text-charcoal transition-colors rounded-[2px]"
      >
        <MessageCircle className="h-5 w-5" strokeWidth={1.6} />
      </a>
    </div>
  );
}
