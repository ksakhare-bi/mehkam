import type { Metadata } from "next";
import { Suspense } from "react";
import {
  Compass,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { InstagramIcon } from "@/components/layout/InstagramIcon";
import { PublicShell } from "@/components/layout/PublicShell";
import { PageHero } from "@/components/layout/PageHero";
import { ContactFormClient } from "@/components/public/ContactFormClient";
import { InstagramQrCard } from "@/components/public/InstagramQrCard";
import { HERO_MOBILE_IMAGES } from "@/lib/site-defaults";
import { getSiteContact, getSiteMedia } from "@/lib/content-service";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Request a bespoke event fragrance consultation with MEHKAM LUXE via our enquiry form or WhatsApp concierge.",
  path: "/contact-us",
  image: "/images/hero-contact-us.jpg",
  imageAlt: "Contact MEHKAM LUXE Consultation Lounge",
});

export default async function ContactUsPage() {
  const [contact, siteMedia] = await Promise.all([
    getSiteContact(),
    getSiteMedia(),
  ]);

  const cleanWa = contact.whatsappNumber.replace(/\D/g, "") || "917803059021";
  const waHref = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    "Hello MEHKAM LUXE, I would like to request a fragrance consultation."
  )}`;

  return (
    <PublicShell>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Create Something Memorable."
        subtitle="Tell us about your space or celebration and we will be in touch."
        imageUrl={siteMedia.contactHeroUrl}
        mobileImageUrl={HERO_MOBILE_IMAGES.contactHero}
      />

      <section className="bg-cream py-20 md:py-28 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left ~60%: Enquiry Form */}
          <div className="lg:col-span-7">
            <p className="eyebrow">Enquiry</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-semibold text-royal leading-[1.06] tracking-[-0.015em]">
              Request a consultation
            </h2>
            <div className="mt-10">
              <Suspense fallback={null}>
                <ContactFormClient whatsappNumber={contact.whatsappNumber} />
              </Suspense>
            </div>
          </div>

          {/* Right ~40%: Warm Ivory Connect Card */}
          <div className="lg:col-span-5 rounded-xl bg-ivory/75 border border-royal/15 p-8 sm:p-10 space-y-6">
            <div>
              <p className="eyebrow">Connect</p>
              <h2 className="mt-3 font-display text-3xl md:text-4xl font-semibold text-royal leading-[1.08] tracking-[-0.015em]">
                Get in touch
              </h2>
            </div>

            <div className="space-y-5 pt-2">
              <div className="flex items-start gap-4">
                <Phone
                  className="h-4 w-4 text-gold-text shrink-0 mt-1"
                  strokeWidth={1.6}
                />
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.18em] text-gold-text font-medium">
                    Business Phone
                  </p>
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                    className="mt-1 block text-sm font-medium text-royal hover:text-gold-text transition-colors"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MessageCircle
                  className="h-4 w-4 text-gold-text shrink-0 mt-1"
                  strokeWidth={1.6}
                />
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.18em] text-gold-text font-medium">
                    WhatsApp Concierge
                  </p>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm font-medium text-royal hover:text-gold-text transition-colors"
                  >
                    Chat on WhatsApp →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail
                  className="h-4 w-4 text-gold-text shrink-0 mt-1"
                  strokeWidth={1.6}
                />
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.18em] text-gold-text font-medium">
                    Business Email
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1 block text-sm font-medium text-royal hover:text-gold-text transition-colors"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <InstagramIcon className="h-4 w-4 text-gold-text shrink-0 mt-1" />
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.18em] text-gold-text font-medium">
                    Instagram
                  </p>
                  <a
                    href={contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm font-medium text-royal hover:text-gold-text transition-colors"
                  >
                    {contact.instagramHandle}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin
                  className="h-4 w-4 text-gold-text shrink-0 mt-1"
                  strokeWidth={1.6}
                />
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.18em] text-gold-text font-medium">
                    Business Address
                  </p>
                  <p className="mt-1 text-sm text-charcoal/85">
                    {contact.businessAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-4 border-t border-royal/15">
                <Compass
                  className="h-4 w-4 text-gold-text shrink-0 mt-1"
                  strokeWidth={1.6}
                />
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.18em] text-gold-text font-medium">
                    Service Locations
                  </p>
                  <p className="mt-1 text-xs text-charcoal/80 leading-relaxed">
                    {contact.serviceLocations}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-royal/15">
                <p className="text-[10.5px] uppercase tracking-[0.18em] text-gold-text font-medium">
                  Consultation Hours
                </p>
                <p className="mt-1 text-xs text-charcoal/80 leading-relaxed">
                  Monday – Saturday · 10:00 AM – 7:00 PM IST. Enquiries are
                  answered within 24 hours.
                </p>
              </div>

              <div className="pt-4 border-t border-royal/15 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.18em] text-gold-text font-medium">
                    Scan to Follow
                  </p>
                  <p className="mt-1 text-xs text-charcoal/80 leading-relaxed">
                    Point your phone camera to open our Instagram profile.
                  </p>
                </div>
                <InstagramQrCard
                  url={contact.instagramUrl}
                  handle={contact.instagramHandle}
                  size="sm"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
