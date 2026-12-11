"use client";

import { useEffect, useRef, useState } from "react";
import { HelpCircle, MessageCircle, X } from "lucide-react";
import { InstagramIcon } from "./InstagramIcon";
import { ConciergeChat } from "./ConciergeChat";

export function WhatsAppFloat({
  whatsappNumber,
  instagramUrl = "https://instagram.com/mehkamluxe",
}: {
  whatsappNumber: string;
  instagramUrl?: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen && !chatOpen) return;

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
        setChatOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, chatOpen]);

  const cleanNumber = whatsappNumber.replace(/\D/g, "") || "919820000000";
  const text = encodeURIComponent(
    "Hello MEHKAM LUXE, I'd like to enquire about a bespoke fragrance experience."
  );
  const waHref = `https://wa.me/${cleanNumber}?text=${text}`;
  const igHref = instagramUrl || "https://instagram.com/mehkamluxe";

  return (
    <div ref={containerRef}>
      <ConciergeChat
        open={chatOpen}
        onClose={() => setChatOpen(false)}
        whatsappNumber={whatsappNumber}
        instagramUrl={igHref}
      />

      <div className="fixed bottom-5 right-5 md:bottom-6 md:right-6 z-40 flex flex-col items-end">
        {/* Expandable Action Buttons */}
        <div
          className={`flex flex-col items-end gap-2.5 mb-3 transition-all duration-200 origin-bottom ${
            menuOpen && !chatOpen
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 translate-y-3 pointer-events-none"
          }`}
          aria-hidden={!menuOpen || chatOpen}
        >
          <button
            type="button"
            tabIndex={menuOpen && !chatOpen ? 0 : -1}
            onClick={() => {
              setMenuOpen(false);
              setChatOpen(true);
            }}
            aria-label="Ask MEHKAM FAQ Assistant"
            className="group flex items-center gap-2.5 cursor-pointer"
          >
            <span className="px-2.5 py-1 rounded-full bg-charcoal/95 text-cream border border-gold/40 text-[10.5px] font-medium uppercase tracking-[0.16em] shadow-md transition-colors group-hover:border-gold">
              Ask FAQ
            </span>
            <span className="flex h-11 w-11 md:h-12 md:w-12 items-center justify-center rounded-full bg-charcoal text-cream border border-gold/70 shadow-lg transition-all duration-200 group-hover:bg-gold group-hover:text-charcoal group-hover:scale-105">
              <HelpCircle className="h-5 w-5" strokeWidth={1.6} />
            </span>
          </button>

          <a
            href={igHref}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={menuOpen && !chatOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
            aria-label="Connect with MEHKAM LUXE on Instagram"
            className="group flex items-center gap-2.5"
          >
            <span className="px-2.5 py-1 rounded-full bg-charcoal/95 text-cream border border-gold/40 text-[10.5px] font-medium uppercase tracking-[0.16em] shadow-md transition-colors group-hover:border-gold">
              Instagram
            </span>
            <span className="flex h-11 w-11 md:h-12 md:w-12 items-center justify-center rounded-full bg-charcoal text-cream border border-gold/70 shadow-lg transition-all duration-200 group-hover:bg-gold group-hover:text-charcoal group-hover:scale-105">
              <InstagramIcon className="h-5 w-5" />
            </span>
          </a>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={menuOpen && !chatOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
            aria-label="Chat with MEHKAM LUXE on WhatsApp"
            className="group flex items-center gap-2.5"
          >
            <span className="px-2.5 py-1 rounded-full bg-charcoal/95 text-cream border border-gold/40 text-[10.5px] font-medium uppercase tracking-[0.16em] shadow-md transition-colors group-hover:border-gold">
              WhatsApp
            </span>
            <span className="flex h-11 w-11 md:h-12 md:w-12 items-center justify-center rounded-full bg-charcoal text-cream border border-gold/70 shadow-lg transition-all duration-200 group-hover:bg-gold group-hover:text-charcoal group-hover:scale-105">
              <MessageCircle className="h-5 w-5" strokeWidth={1.6} />
            </span>
          </a>
        </div>

        {/* Main Toggle Button */}
        <button
          type="button"
          onClick={() => {
            if (chatOpen) {
              setChatOpen(false);
              setMenuOpen(false);
            } else {
              setMenuOpen((prev) => !prev);
            }
          }}
          aria-expanded={menuOpen || chatOpen}
          aria-label={
            menuOpen || chatOpen
              ? "Close concierge menu"
              : "Open concierge, WhatsApp, or Instagram"
          }
          className={`${
            chatOpen ? "hidden sm:flex" : "flex"
          } h-12 w-12 md:h-13 md:w-13 items-center justify-center rounded-full bg-charcoal text-cream border border-gold/70 shadow-xl transition-all duration-300 hover:bg-gold hover:text-charcoal hover:scale-105 cursor-pointer`}
        >
          {menuOpen || chatOpen ? (
            <X className="h-5 w-5" strokeWidth={1.6} />
          ) : (
            <MessageCircle className="h-5 w-5" strokeWidth={1.6} />
          )}
        </button>
      </div>
    </div>
  );
}
