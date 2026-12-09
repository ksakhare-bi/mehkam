import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { InstagramIcon } from "./InstagramIcon";
import type { SiteContactInfo } from "@/lib/site-defaults";

export function Footer({ contact }: { contact: SiteContactInfo }) {
  return (
    <footer className="jali-bg-charcoal text-ivory border-t border-gold/30">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Column 1: Brand */}
        <div className="md:col-span-5">
          <Link href="/" className="inline-flex flex-col leading-none">
            <span className="font-display text-3xl tracking-[0.22em] text-cream">
              MEHKAM
            </span>
            <span className="text-[11px] tracking-[0.42em] text-gold uppercase mt-1">
              LUXE
            </span>
          </Link>
          <p className="mt-5 font-accent italic text-lg text-ivory/90 max-w-sm leading-relaxed">
            &ldquo;{contact.tagline}&rdquo;
          </p>
          <p className="mt-4 text-xs text-ivory/70 leading-relaxed max-w-sm">
            A luxury Indian fragrance house curating bespoke atmospheric
            experiences for royal weddings, corporate gatherings, festivals, and
            private celebrations.
          </p>
        </div>

        {/* Column 2: Explore */}
        <div className="md:col-span-3">
          <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-gold">
            Explore
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-ivory/85">
            <li>
              <Link href="/about" className="hover:text-gold transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-gold transition-colors">
                Our Services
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
                href="/fragrance-collection"
                className="hover:text-gold transition-colors"
              >
                Fragrance Collection
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-gold transition-colors">
                Gallery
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
              <Link href="/contact" className="hover:text-gold transition-colors">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Connect */}
        <div className="md:col-span-4">
          <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-gold">
            Connect
          </h3>
          <ul className="mt-5 space-y-3.5 text-sm text-ivory/85">
            <li className="flex items-start gap-3">
              <Phone className="h-4 w-4 text-gold shrink-0 mt-0.5" strokeWidth={1.6} />
              <a
                href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                className="hover:text-gold transition-colors"
              >
                {contact.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="h-4 w-4 text-gold shrink-0 mt-0.5" strokeWidth={1.6} />
              <a
                href={`mailto:${contact.email}`}
                className="hover:text-gold transition-colors"
              >
                {contact.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <InstagramIcon
                className="h-4 w-4 text-gold shrink-0 mt-0.5"
              />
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
              <MapPin
                className="h-4 w-4 text-gold shrink-0 mt-0.5"
                strokeWidth={1.6}
              />
              <span className="text-ivory/75 text-xs leading-relaxed">
                {contact.businessAddress}
                <br />
                <span className="text-gold/90">Serving:</span>{" "}
                {contact.serviceLocations}
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-gold/20 py-5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] tracking-[0.18em] text-ivory/60 uppercase">
          <p>© {new Date().getFullYear()} {contact.brandName}. All Rights Reserved.</p>
          <p>Luxury Event Fragrance Experiences · India</p>
        </div>
      </div>
    </footer>
  );
}
