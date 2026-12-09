"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/our-services", label: "Our Services" },
  { href: "/fragrance-experiences", label: "Fragrance Experiences" },
  { href: "/gallery", label: "Gallery" },
  { href: "/why-choose-us", label: "Why Choose Us" },
  { href: "/contact-us", label: "Contact Us" },
];

export function Navbar({ whatsappNumber }: { whatsappNumber: string }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const cleanWa = whatsappNumber.replace(/\D/g, "") || "919820000000";
  const waHref = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    "Hello MEHKAM LUXE, I'd like to enquire about a bespoke fragrance experience."
  )}`;

  return (
    <header className="fixed top-0 inset-x-0 z-50 transition-all duration-300">
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-cream/95 backdrop-blur-md border-b border-gold/40 shadow-[0_10px_30px_-20px_rgba(85,58,45,0.35)]"
            : "bg-gradient-to-b from-charcoal/70 to-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between gap-4">
          {/* Logo Left */}
          <Link
            href="/"
            className="flex flex-col items-start leading-none group shrink-0"
            aria-label="MEHKAM LUXE Home"
          >
            <span
              className={`font-display text-2xl sm:text-[26px] font-semibold tracking-[0.22em] transition-colors ${
                scrolled
                  ? "text-royal group-hover:text-gold-text"
                  : "text-cream group-hover:text-gold"
              }`}
            >
              MEHKAM
            </span>
            <span
              className={`font-sans text-[10px] font-medium tracking-[0.42em] uppercase mt-0.5 pl-0.5 ${
                scrolled ? "text-gold-text" : "text-gold"
              }`}
            >
              LUXE
            </span>
          </Link>

          {/* Desktop Navigation Right */}
          <nav
            aria-label="Main Navigation"
            className="hidden xl:flex items-center gap-5"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`link-gold relative py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors whitespace-nowrap ${
                    scrolled
                      ? isActive
                        ? "text-royal"
                        : "text-charcoal/80 hover:text-royal"
                      : isActive
                      ? "text-gold"
                      : "text-cream/90 hover:text-gold"
                  }`}
                >
                  {link.label}
                  {isActive ? (
                    <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-gold" />
                  ) : null}
                </Link>
              );
            })}
            <Link
              href="/contact-us"
              className="btn-royal !py-2.5 !px-5 !text-[11px] shrink-0"
            >
              Enquire Now
            </Link>
          </nav>

          {/* Mobile / Tablet Menu Toggle */}
          <div className="flex xl:hidden items-center gap-3">
            <Link
              href="/contact-us"
              className="hidden sm:inline-flex btn-royal !py-2.5 !px-4 !text-[11px]"
            >
              Enquire Now
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className={`min-h-[44px] min-w-[44px] flex items-center justify-center border transition-colors ${
                scrolled
                  ? "text-royal border-gold/50 hover:text-gold-text"
                  : "text-cream border-gold/60 hover:text-gold"
              }`}
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>

      {/* Full-Screen Royal Mobile Drawer */}
      {mobileOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 bg-charcoal text-cream flex flex-col justify-between p-6 overflow-y-auto section-jaali"
        >
          <div className="relative z-10 flex items-center justify-between border-b border-gold/25 pb-4">
            <div className="flex flex-col leading-none">
              <span className="font-display text-2xl tracking-[0.22em] text-cream">
                MEHKAM
              </span>
              <span className="text-[10px] tracking-[0.42em] text-gold uppercase mt-0.5">
                LUXE
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center text-gold border border-gold/50 hover:bg-gold hover:text-charcoal transition-colors"
            >
              <X className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>

          <nav
            aria-label="Mobile Navigation Links"
            className="relative z-10 my-auto py-8 flex flex-col items-center gap-4 text-center"
          >
            <p className="font-accent italic text-xs tracking-[0.25em] text-gold uppercase mb-2">
              ◆ The Royal Art of Fragrance ◆
            </p>
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`min-h-[44px] flex items-center font-display text-3xl tracking-wide transition-colors ${
                    isActive ? "text-gold italic" : "text-cream hover:text-gold"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-3 border-t border-gold/25 pt-5">
            <Link
              href="/contact-us"
              onClick={() => setMobileOpen(false)}
              className="btn-royal w-full sm:w-auto"
            >
              Enquire Now
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-outline w-full sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
