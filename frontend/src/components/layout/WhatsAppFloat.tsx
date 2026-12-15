"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MessagesSquare, X } from "lucide-react";
import { playConciergeChime } from "@/lib/sound";
import { InstagramIcon } from "./InstagramIcon";

function WhatsAppIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2a9.94 9.94 0 0 0-8.46 15.17L2 22l4.98-1.53A9.95 9.95 0 1 0 12.04 2Zm5.8 14.13c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.13.11-1.82-.11-.42-.14-.96-.32-1.65-.62-2.9-1.26-4.79-4.18-4.94-4.38-.15-.2-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.28.1 1.75.82 2.05.97.3.15.5.22.57.35.08.12.08.73-.16 1.41Z" />
    </svg>
  );
}

export function WhatsAppFloat({
  whatsappNumber,
  instagramUrl = "https://www.instagram.com/mehkam.luxe?cnvx=b24xbWk3NHBldWN3",
}: {
  whatsappNumber: string;
  instagramUrl?: string;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const prevOpenRef = useRef(false);

  // Open floating social/message options every time the user lands on the Home page
  useEffect(() => {
    const timer = setTimeout(() => {
      setMenuOpen(pathname === "/");
    }, pathname === "/" ? 250 : 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  // Play subtle chime whenever the floating message menu opens
  useEffect(() => {
    if (menuOpen && !prevOpenRef.current) {
      playConciergeChime("open");
    }
    prevOpenRef.current = menuOpen;
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const cleanNumber = whatsappNumber.replace(/\D/g, "") || "917803059021";
  const text = encodeURIComponent(
    "Hello MEHKAM LUXE, I'd like to enquire about a bespoke fragrance experience."
  );
  const waHref = `https://wa.me/${cleanNumber}?text=${text}`;
  const igHref =
    instagramUrl || "https://www.instagram.com/mehkam.luxe?cnvx=b24xbWk3NHBldWN3";

  return (
    <div ref={containerRef}>
      <div
        onMouseEnter={() => setMenuOpen(true)}
        onMouseLeave={() => setMenuOpen(false)}
        className="fixed bottom-5 right-5 md:bottom-6 md:right-6 z-40 flex flex-col items-end"
      >
        {/* Speed-Dial Floating Action Circles (No outer box) */}
        <div
          className={`flex flex-col items-end gap-3 pb-3 transition-all duration-200 origin-bottom ${
            menuOpen
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 translate-y-3 pointer-events-none"
          }`}
          aria-hidden={!menuOpen}
        >
          <a
            href={igHref}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
            aria-label="Connect with MEHKAM LUXE on Instagram"
            className="group relative flex items-center"
          >
            <span className="pointer-events-none mr-3 whitespace-nowrap rounded-full bg-charcoal px-3 py-1 text-[13px] font-medium tracking-wide text-cream opacity-0 shadow-md transition-all duration-200 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0">
              Instagram
            </span>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white shadow-[0_8px_24px_rgba(0,0,0,0.28)] ring-2 ring-white/80 transition-transform duration-200 group-hover:scale-110">
              <InstagramIcon className="h-5 w-5" />
            </span>
          </a>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
            aria-label="Chat with MEHKAM LUXE on WhatsApp"
            className="group relative flex items-center"
          >
            <span className="pointer-events-none mr-3 whitespace-nowrap rounded-full bg-charcoal px-3 py-1 text-[13px] font-medium tracking-wide text-cream opacity-0 shadow-md transition-all duration-200 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0">
              WhatsApp
            </span>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,0.28)] ring-2 ring-white/80 transition-transform duration-200 group-hover:bg-[#1ebe5d] group-hover:scale-110">
              <WhatsAppIcon className="h-6 w-6" />
            </span>
          </a>
        </div>

        {/* Main Toggle Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={
            menuOpen ? "Close social chat menu" : "Open WhatsApp or Instagram"
          }
          className="relative flex h-13 w-13 md:h-14 md:w-14 items-center justify-center rounded-full bg-royal text-cream border-2 border-gold shadow-[0_10px_28px_rgba(0,0,0,0.36)] transition-all duration-300 hover:scale-105 cursor-pointer"
        >
          {!menuOpen ? (
            <span
              className="absolute inset-0 rounded-full border border-gold/60 animate-ping opacity-35 pointer-events-none"
              aria-hidden="true"
            />
          ) : null}
          {menuOpen ? (
            <X className="h-6 w-6 transition-transform duration-200" strokeWidth={2} />
          ) : (
            <MessagesSquare className="h-6 w-6" strokeWidth={1.9} />
          )}
        </button>
      </div>
    </div>
  );
}
