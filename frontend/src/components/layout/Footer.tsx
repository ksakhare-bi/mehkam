import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { InstagramIcon } from "./InstagramIcon";
import { Divider } from "@/components/ornaments/Divider";
import type { SiteContactInfo } from "@/lib/site-defaults";

/**
 * Four-column MEHKAM LUXE footer (Brand, Explore, Contact, Follow).
 */
export function Footer({ contact }: { contact: SiteContactInfo }) {
  const cleanWa = contact.whatsappNumber.replace(/\D/g, "") || "919820000000";
  const waHref = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    "Hello MEHKAM LUXE, I'd like to enquire about an event fragrance experience."
  )}`;

  return (
    <footer className="bg-charcoal text-ivory border-t border-gold/30 pb-16 md:pb-0">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Column 1: Brand + Tagline */}
          <div className="lg:col-span-4">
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
            <p className="mt-4 text-sm text-ivory/75 leading-relaxed max-w-sm">
              A luxury Indian fragrance house curating bespoke atmospheric
              experiences for weddings, corporate gatherings, festivals, and
              private celebrations.
            </p>
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-gold">
              Explore
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-ivory/85">
              <li>
                <Link href="/about-us" className="hover:text-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/our-services" className="hover:text-gold transition-colors">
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
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-gold">
              Contact
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/85">
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-gold shrink-0 mt-1" strokeWidth={1.6} />
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                  className="hover:text-gold transition-colors"
                >
                  {contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-gold shrink-0 mt-1" strokeWidth={1.6} />
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-gold transition-colors"
                >
                  {contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-gold shrink-0 mt-1" strokeWidth={1.6} />
                <span className="text-ivory/80 text-xs leading-relaxed">
                  {contact.businessAddress}
                  <br />
                  <span className="text-gold">Serving:</span>{" "}
                  {contact.serviceLocations}
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Follow */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-gold">
              Follow
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/85">
              <li>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-gold transition-colors"
                >
                  <InstagramIcon className="h-4 w-4 text-gold" />
                  <span>{contact.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-gold transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-gold" strokeWidth={1.6} />
                  <span>WhatsApp Concierge</span>
                </a>
              </li>
              <li className="pt-2">
                <Link
                  href="/contact-us"
                  className="btn-gold-outline !py-2 !px-4 !text-[11px]"
                >
                  Enquire Now
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <Divider light />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs tracking-[0.14em] text-ivory/65 uppercase">
          <p>
            © {new Date().getFullYear()} {contact.brandName}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/contact-us" className="hover:text-gold transition-colors">
              Privacy &amp; Enquiries
            </Link>
            <span>India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
