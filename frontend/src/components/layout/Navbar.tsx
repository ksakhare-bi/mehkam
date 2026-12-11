"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, MessageCircle, Phone, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/our-services", label: "Our Services" },
  { href: "/about-us", label: "About Us" },
  { href: "/fragrance-experiences", label: "Fragrance Experiences" },
  { href: "/why-choose-us", label: "Why Choose Us" },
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
            ? "bg-cream/95 backdrop-blur-md border-b border-royal/15 shadow-[0_12px_30px_-24px_rgba(41,35,31,0.45)]"
            : "bg-gradient-to-b from-black/75 via-black/40 to-transparent pt-0.5"
        }`}
      >
        <div className="max-w-full xl:max-w-[95%] mx-auto px-0.5 sm:px-6 h-20 sm:h-24 md:h-26 flex items-center justify-between gap-1 sm:gap-4">
          {/* Logo Left */}
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3 shrink-0"
            aria-label="MEHKAM LUXE Home"
          >
            <Image
              src="/images/main-logo.png"
              alt="MEHKAM LUXE"
              width={112}
              height={112}
              priority
              className="h-18 w-18 sm:h-24 sm:w-24 md:h-26 md:w-26 object-contain"
            />
            <span className="flex flex-col leading-none">
              <span
                className={`font-display text-lg sm:text-xl md:text-2xl font-semibold tracking-[0.22em] -ml-2 sm:-ml-0 uppercase transition-colors ${
                  scrolled ? "text-royal" : "text-cream drop-shadow-xs"
                }`}
              >
                MEHKAM
              </span>
              <span
                className={`mt-1 text-[9px] -ml-2 sm:-ml-0 sm:text-[10px] font-medium tracking-[0.42em] uppercase transition-colors ${
                  scrolled ? "text-gold-text" : "text-gold-light drop-shadow-xs"
                }`}
              >
                LUXE
              </span>
            </span>
          </Link>

          {/* Desktop Navigation Right */}
          <nav
            aria-label="Main Navigation"
            className="hidden xl:flex items-center gap-7 -translate-y-1.5"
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
                  className={`relative py-1 text-xs font-semibold uppercase tracking-[0.18em] transition-colors whitespace-nowrap ${
                    scrolled
                      ? isActive
                        ? "text-royal"
                        : "text-royal/85 hover:text-royal"
                      : isActive
                      ? "text-gold-light drop-shadow-xs"
                      : "text-cream hover:text-gold-light drop-shadow-xs"
                  }`}
                >
                  {link.label}
                  {isActive ? (
                    <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-gold" />
                  ) : null}
                </Link>
              );
            })}
            <Link
              href="/contact-us"
              className={`ml-0 !px-5 !py-2.5 !text-xs !font-semibold shrink-0 ${
                scrolled
                  ? "btn-royal"
                  : "btn-royal !bg-cream !border-cream !text-royal hover:!bg-gold hover:!border-gold hover:!text-cream"
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* Mobile / Tablet Menu Toggle */}
          <div className="flex xl:hidden items-center gap-2 sm:-translate-y-1 md:-translate-y-1.5 mr-3 sm:mr-0">
            <Link
              href="/contact-us"
              className="!hidden md:!inline-flex btn-royal !py-2.5 !px-4 !text-[10.5px]"
            >
              Contact Us
            </Link>
            <Link
              href="/contact-us"
              aria-label="Contact Us"
              className={`min-h-[44px] min-w-[44px] flex md:hidden items-center justify-center border transition-colors ${
                scrolled
                  ? "text-royal border-royal/20 hover:border-gold"
                  : "text-cream border-gold/60 hover:text-gold"
              }`}
            >
              <Phone className="h-4 w-4" strokeWidth={1.4} />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className={`min-h-[44px] min-w-[44px] flex items-center justify-center border transition-colors px-1 ${
                scrolled
                  ? "text-royal border-royal/20 hover:border-gold"
                  : "text-cream border-gold/60 hover:text-gold"
              }`}
            >
              <Menu className="h-4 w-4" strokeWidth={1} />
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
          className="fixed inset-0 z-50 bg-charcoal text-cream flex flex-col justify-between p-6 overflow-y-auto"
        >
          <div className="flex items-center justify-between border-b border-gold/25 pb-4">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5 sm:gap-3 shrink-0"
              aria-label="MEHKAM LUXE Home"
            >
              <Image
                src="/images/main-logo.png"
                alt="MEHKAM LUXE"
                width={112}
                height={112}
                className="h-18 w-18 sm:h-24 sm:w-24 object-contain"
              />
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg sm:text-xl font-semibold tracking-[0.22em] -ml-2 sm:-ml-0 uppercase text-cream">
                  MEHKAM
                </span>
                <span className="mt-1 text-[9px] -ml-2 sm:-ml-0 sm:text-[10px] font-medium tracking-[0.42em] uppercase text-gold-light">
                  LUXE
                </span>
              </span>
            </Link>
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
            className="my-auto py-8 flex flex-col items-center gap-5 text-center"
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
                  onClick={() => setMobileOpen(false)}
                  className={`min-h-[44px] flex items-center font-display text-2xl tracking-wide transition-colors ${
                    isActive ? "text-gold italic" : "text-cream hover:text-gold"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 border-t border-gold/25 pt-5">
            <Link
              href="/contact-us"
              onClick={() => setMobileOpen(false)}
              className="btn-gold-outline w-full sm:w-auto"
            >
              Contact Us
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-royal w-full sm:w-auto"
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
