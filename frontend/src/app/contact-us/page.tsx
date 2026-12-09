import type { Metadata } from "next";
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
import { SectionHeader } from "@/components/layout/SectionHeader";
import { ContactFormClient } from "@/components/public/ContactFormClient";
import { HERO_FALLBACK_IMAGES } from "@/lib/site-defaults";
import { getSiteContact } from "@/lib/content-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Request a bespoke event fragrance consultation with MEHKAM LUXE via our enquiry form or WhatsApp.",
  alternates: { canonical: "/contact-us" },
};

export default async function ContactUsPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const [contact, resolvedParams] = await Promise.all([
    getSiteContact(),
    searchParams,
  ]);

  const cleanWa = contact.whatsappNumber.replace(/\D/g, "") || "919820000000";
  const waHref = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    "Hello MEHKAM LUXE, I would like to request a fragrance consultation."
  )}`;

  return (
    <PublicShell>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Create Something Memorable."
        subtitle="Share your celebration details and our fragrance specialists will be in touch."
        imageUrl={HERO_FALLBACK_IMAGES.contactHero}
      />

      <section className="bg-cream section-band">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Enquiry Form */}
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="Enquiry"
              title="Request a Consultation"
              align="left"
            />
            <div className="mt-8">
              <ContactFormClient
                whatsappNumber={contact.whatsappNumber}
                initialService={resolvedParams.service || ""}
              />
            </div>
          </div>

          {/* Right: Contact Details */}
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Connect"
              title="Get in Touch"
              align="left"
            />

            <div className="mt-8 jharokha-card p-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-full border border-gold flex items-center justify-center text-royal shrink-0">
                  <Phone className="h-4 w-4" strokeWidth={1.6} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gold-text font-medium">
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
                <div className="h-10 w-10 rounded-full border border-gold flex items-center justify-center text-royal shrink-0">
                  <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gold-text font-medium">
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
                <div className="h-10 w-10 rounded-full border border-gold flex items-center justify-center text-royal shrink-0">
                  <Mail className="h-4 w-4" strokeWidth={1.6} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gold-text font-medium">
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
                <div className="h-10 w-10 rounded-full border border-gold flex items-center justify-center text-royal shrink-0">
                  <InstagramIcon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gold-text font-medium">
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
                <div className="h-10 w-10 rounded-full border border-gold flex items-center justify-center text-royal shrink-0">
                  <MapPin className="h-4 w-4" strokeWidth={1.6} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gold-text font-medium">
                    Business Address
                  </p>
                  <p className="mt-1 text-sm text-charcoal/90">
                    {contact.businessAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-4 border-t border-gold/25">
                <div className="h-10 w-10 rounded-full border border-gold flex items-center justify-center text-royal shrink-0">
                  <Compass className="h-4 w-4" strokeWidth={1.6} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gold-text font-medium">
                    Service Locations
                  </p>
                  <p className="mt-1 text-sm text-charcoal/85 leading-relaxed">
                    {contact.serviceLocations}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
