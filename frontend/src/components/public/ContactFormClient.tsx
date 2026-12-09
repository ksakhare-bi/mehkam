"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const EVENT_TYPES = [
  "Wedding / Royal Celebration",
  "Corporate Event / Product Launch",
  "Festival / Cultural Gathering",
  "Private Party / Milestone",
  "Other Special Occasion",
];

const SERVICE_OPTIONS = [
  "Wedding Fragrance Experiences",
  "Corporate Events",
  "Festivals & Celebrations",
  "Private Parties",
  "Bespoke Fragrance Consultation",
];

export function ContactFormClient({
  whatsappNumber,
  initialService = "",
}: {
  whatsappNumber: string;
  initialService?: string;
}) {
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [eventDate, setEventDate] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [serviceRequired, setServiceRequired] = useState(
    initialService || SERVICE_OPTIONS[0]
  );
  const [message, setMessage] = useState("");
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(
    null
  );

  function buildWhatsappUrl() {
    const cleanPhone = whatsappNumber.replace(/\D/g, "") || "919820000000";
    const lines = [
      `Hello MEHKAM LUXE, I would like to enquire about an event fragrance experience.`,
      `• Name: ${fullName}`,
      `• Mobile: ${mobile}`,
      `• Email: ${email}`,
      `• Event Type: ${eventType}`,
      `• Service Required: ${serviceRequired}`,
      `• Event Date: ${eventDate || "Flexible / TBD"}`,
      `• Event Location: ${eventLocation}`,
      message ? `• Notes: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(lines)}`;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          mobile,
          email,
          eventType,
          eventDate,
          eventLocation,
          serviceRequired,
          message,
          website: websiteHoneypot,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Please check your details and try again.");
        setSubmitting(false);
        return;
      }

      const waUrl = buildWhatsappUrl();
      setSubmittedWhatsappUrl(waUrl);
      toast.success(
        "Your enquiry has been received. Our team will connect with you shortly."
      );
    } catch {
      toast.error("Unable to submit right now. Please try WhatsApp directly.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedWhatsappUrl) {
    return (
      <div className="jharokha-card p-8 sm:p-10 text-center">
        <CheckCircle2
          className="h-12 w-12 text-gold mx-auto"
          strokeWidth={1.5}
        />
        <h3 className="mt-4 font-display text-3xl text-royal">
          Thank You, {fullName}
        </h3>
        <p className="mt-3 text-sm text-charcoal/80 leading-relaxed max-w-md mx-auto">
          Your consultation request has been recorded. You can also continue
          directly with our fragrance concierge on WhatsApp.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
          <a
            href={submittedWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-royal"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Continue on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedWhatsappUrl(null);
              setFullName("");
              setMobile("");
              setEmail("");
              setEventDate("");
              setEventLocation("");
              setMessage("");
            }}
            className="btn-dark-outline"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  const serviceList = SERVICE_OPTIONS.includes(serviceRequired)
    ? SERVICE_OPTIONS
    : [serviceRequired, ...SERVICE_OPTIONS];

  return (
    <form
      onSubmit={handleSubmit}
      className="jharokha-card p-7 sm:p-10 space-y-5"
    >
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteHoneypot}
          onChange={(e) => setWebsiteHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <Label
            htmlFor="fullName"
            className="text-[11px] uppercase tracking-[0.18em] text-royal"
          >
            Full Name *
          </Label>
          <Input
            id="fullName"
            required
            placeholder="Your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="rounded-none bg-cream/80 border-gold/45 focus-visible:ring-gold"
          />
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="mobile"
            className="text-[11px] uppercase tracking-[0.18em] text-royal"
          >
            Mobile Number *
          </Label>
          <Input
            id="mobile"
            type="tel"
            required
            placeholder="+91 98200 00000"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="rounded-none bg-cream/80 border-gold/45 focus-visible:ring-gold"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <Label
            htmlFor="email"
            className="text-[11px] uppercase tracking-[0.18em] text-royal"
          >
            Email Address *
          </Label>
          <Input
            id="email"
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-none bg-cream/80 border-gold/45 focus-visible:ring-gold"
          />
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="eventDate"
            className="text-[11px] uppercase tracking-[0.18em] text-royal"
          >
            Event Date
          </Label>
          <Input
            id="eventDate"
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className="rounded-none bg-cream/80 border-gold/45 focus-visible:ring-gold"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <Label
            htmlFor="eventType"
            className="text-[11px] uppercase tracking-[0.18em] text-royal"
          >
            Event Type *
          </Label>
          <select
            id="eventType"
            required
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            className="w-full h-10 px-3 text-sm bg-cream/80 border border-gold/45 text-charcoal focus:outline-none focus:border-gold"
          >
            {EVENT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <Label
            htmlFor="serviceRequired"
            className="text-[11px] uppercase tracking-[0.18em] text-royal"
          >
            Service Required *
          </Label>
          <select
            id="serviceRequired"
            required
            value={serviceRequired}
            onChange={(e) => setServiceRequired(e.target.value)}
            className="w-full h-10 px-3 text-sm bg-cream/80 border border-gold/45 text-charcoal focus:outline-none focus:border-gold"
          >
            {serviceList.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label
          htmlFor="eventLocation"
          className="text-[11px] uppercase tracking-[0.18em] text-royal"
        >
          Event Location / Venue City *
        </Label>
        <Input
          id="eventLocation"
          required
          placeholder="e.g., Udaipur, Jaipur, Mumbai, Delhi NCR"
          value={eventLocation}
          onChange={(e) => setEventLocation(e.target.value)}
          className="rounded-none bg-cream/80 border-gold/45 focus-visible:ring-gold"
        />
      </div>

      <div className="space-y-2">
        <Label
          htmlFor="message"
          className="text-[11px] uppercase tracking-[0.18em] text-royal"
        >
          Message
        </Label>
        <Textarea
          id="message"
          rows={4}
          placeholder="Tell us about your venue, celebrations, or preferred fragrance mood..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="rounded-none bg-cream/80 border-gold/45 focus-visible:ring-gold"
        />
      </div>

      <div className="pt-2 flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="btn-royal flex-1 disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          <span>{submitting ? "Submitting..." : "Submit Your Enquiry"}</span>
        </button>

        <a
          href={buildWhatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-dark-outline"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp Direct</span>
        </a>
      </div>
    </form>
  );
}
