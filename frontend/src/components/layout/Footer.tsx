import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { InstagramIcon } from "./InstagramIcon";
import { PageBottomSmoke } from "./PageBottomSmoke";
import type { SiteContactInfo } from "@/lib/site-defaults";

/**
 * Four-column MEHKAM LUXE footer (Brand, Services, Explore, Contact) matching the reference layout.
 */
export function Footer({ contact }: { contact: SiteContactInfo }) {
  return (
    <footer className="relative overflow-hidden bg-charcoal text-cream border-t border-gold/20">
      <PageBottomSmoke />
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-12">
        {/* Column 1: Brand */}
        <div className="lg:col-span-4 flex justify-center sm:justify-start">
          <div className="flex flex-col items-center text-center sm:items-start sm:text-left max-w-xs">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <Image
                src="/images/main-logo.png"
                alt="MEHKAM — Fragrance That Celebrates Moments"
                width={128}
                height={128}
                className="w-24 h-24 sm:w-28 sm:h-28 object-contain shrink-0"
              />
              <span className="flex flex-col items-start text-left leading-none">
                <span className="font-display text-2xl sm:text-[1.7rem] font-semibold tracking-[0.22em] uppercase text-cream">
                  MEHKAM
                </span>
                <span className="mt-1.5 text-[10px] sm:text-[11px] font-medium tracking-[0.42em] uppercase text-gold-light">
                  LUXE
                </span>
              </span>
            </Link>
            <p className="mt-4 font-display italic text-base font-medium text-cream leading-relaxed">
              {contact.tagline}
            </p>
          </div>
        </div>

        {/* Column 2: Services */}
        <div className="lg:col-span-3">
          <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-light">
            Services
          </h3>
          <ul className="mt-5 space-y-2.5 text-sm text-cream/95 font-medium">
            <li>
              <Link
                href="/our-services#weddings"
                className="hover:text-gold transition-colors"
              >
                Weddings
              </Link>
            </li>
            <li>
              <Link
                href="/our-services#corporate"
                className="hover:text-gold transition-colors"
              >
                Corporate Events
              </Link>
            </li>
            <li>
              <Link
                href="/our-services#private"
                className="hover:text-gold transition-colors"
              >
                Private Parties
              </Link>
            </li>
            <li>
              <Link
                href="/our-services#festivals"
                className="hover:text-gold transition-colors"
              >
                Festivals &amp; Celebrations
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Explore */}
        <div className="lg:col-span-2">
          <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-light">
            Explore
          </h3>
          <ul className="mt-5 space-y-2.5 text-sm text-cream/95 font-medium">
            <li>
              <Link href="/" className="hover:text-gold transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/our-services" className="hover:text-gold transition-colors">
                Our Services
              </Link>
            </li>
            <li>
              <Link href="/about-us" className="hover:text-gold transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/fragrance-experiences"
                className="hover:text-gold transition-colors"
              >
                Fragrance Experiences
              </Link>
            </li>
            <li>
              <Link
                href="/why-choose-us"
                className="hover:text-gold transition-colors"
              >
                Why Choose Us
              </Link>
            </li>
            <li>
              <Link
                href="/contact-us"
                className="hover:text-gold transition-colors"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact */}
        <div className="lg:col-span-3">
          <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-light">
            Contact
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-cream/95 font-medium">
            <li className="flex items-start gap-3">
              <Phone className="h-4 w-4 text-gold shrink-0 mt-1" strokeWidth={1.5} />
              <a
                href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                className="hover:text-gold transition-colors"
              >
                {contact.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="h-4 w-4 text-gold shrink-0 mt-1" strokeWidth={1.5} />
              <a
                href={`mailto:${contact.email}`}
                className="hover:text-gold transition-colors"
              >
                {contact.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <InstagramIcon className="h-4 w-4 text-gold shrink-0 mt-1" />
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                {contact.instagramHandle}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="h-4 w-4 text-gold shrink-0 mt-1" strokeWidth={1.5} />
              <span className="text-cream/90 text-xs font-medium leading-relaxed">
                {contact.businessAddress}
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-cream/10 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2.5 text-center md:text-left text-[10.5px] font-medium tracking-[0.16em] sm:tracking-[0.22em] text-cream/80 uppercase">
          <p>© {new Date().getFullYear()} {contact.brandName}</p>
          <p className="text-center md:text-right leading-relaxed">
            Weddings · Corporate Events · Festivals · Private Parties
          </p>
        </div>
      </div>
    </footer>
  );
}
