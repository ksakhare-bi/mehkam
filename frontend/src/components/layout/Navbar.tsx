"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services" },
  { href: "/fragrance-experiences", label: "Fragrance Experiences" },
  { href: "/gallery", label: "Gallery" },
  { href: "/why-choose-us", label: "Why Choose Us" },
  { href: "/contact", label: "Contact Us" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Announcement Bar */}
      <div className="jali-bg-charcoal text-ivory/90 py-2 px-4 text-center border-b border-gold/25">
        <p className="font-accent italic text-[11px] sm:text-xs tracking-[0.28em] uppercase">
          <span className="text-gold mr-2">— ◆</span>
          The Royal Art of Fragrance
          <span className="text-gold ml-2">◆ —</span>
        </p>
      </div>

      {/* Main Navigation */}
      <div className="bg-cream/95 backdrop-blur-md border-b border-gold/35 shadow-[0_10px_30px_-20px_rgba(85,58,45,0.35)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 h-20 flex items-center justify-between gap-4">
          {/* Logo Left */}
          <Link
            href="/"
            className="flex flex-col items-start leading-none group shrink-0"
            aria-label="MEHKAM LUXE Home"
          >
            <span className="font-display text-2xl sm:text-[26px] font-semibold tracking-[0.22em] text-royal group-hover:text-gold transition-colors">
              MEHKAM
            </span>
            <span className="font-sans text-[10px] font-medium tracking-[0.42em] text-gold uppercase mt-0.5 pl-0.5">
              LUXE
            </span>
          </Link>

          {/* Desktop Navigation Right */}
          <nav
            aria-label="Main Navigation"
            className="hidden xl:flex items-center gap-6"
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
                  className={`relative py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-royal"
                      : "text-charcoal/75 hover:text-royal"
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
              href="/contact"
              className="btn-royal !py-2.5 !px-5 !text-[10.5px] shrink-0"
            >
              Enquire Now
            </Link>
          </nav>

          {/* Tablet / Mobile Menu Button */}
          <div className="flex xl:hidden items-center gap-3">
            <Link
              href="/contact"
              className="hidden sm:inline-flex btn-royal !py-2 !px-4 !text-[10px]"
            >
              Enquire Now
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="p-2 text-royal hover:text-gold transition-colors border border-gold/40"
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
          className="fixed inset-0 z-50 jali-bg-charcoal text-cream flex flex-col justify-between p-6 overflow-y-auto"
        >
          <div className="flex items-center justify-between border-b border-gold/25 pb-4">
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
              className="p-2 text-ivory hover:text-gold border border-gold/40"
            >
              <X className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>

          <div className="my-auto py-8 flex flex-col items-center gap-5 text-center">
            <p className="font-accent italic text-xs tracking-[0.25em] text-gold uppercase">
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
                  className={`font-display text-2xl sm:text-3xl tracking-wide transition-colors ${
                    isActive ? "text-gold italic" : "text-cream hover:text-gold"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-4">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="btn-gold-outline"
              >
                Enquire Now
              </Link>
            </div>
          </div>

          <p className="text-center text-[11px] tracking-[0.2em] text-ivory/60 uppercase border-t border-gold/20 pt-4">
            Where Royal Traditions Meet the Art of Fragrance
          </p>
        </div>
      ) : null}
    </header>
  );
}
