"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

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

const INDIA_MOBILE_REGEX = /^(?:\+91[\s-]?)?[6-9]\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_MESSAGE_LENGTH = 500;

const underlineFieldClass =
  "rounded-none border-0 border-b border-royal/25 bg-transparent px-0 shadow-none focus-visible:ring-0 focus-visible:border-gold text-charcoal placeholder:text-charcoal/45";

export function ContactFormClient({
  whatsappNumber,
  initialService = "",
}: {
  whatsappNumber: string;
  initialService?: string;
}) {
  const today = new Date().toISOString().split("T")[0];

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
  const [consent, setConsent] = useState(true);
  const [websiteHoneypot, setWebsiteHoneypot] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(
    null
  );

  function validateField(name: string, value: string): string {
    if (name === "fullName" && value.trim().length < 2) {
      return "Please enter your full name (at least 2 characters).";
    }
    if (
      name === "mobile" &&
      !INDIA_MOBILE_REGEX.test(value.replace(/\s+/g, ""))
    ) {
      return "Enter a valid 10-digit Indian mobile number (+91 optional).";
    }
    if (name === "email" && !EMAIL_REGEX.test(value.trim())) {
      return "Please enter a valid email address.";
    }
    if (name === "eventLocation" && value.trim().length < 2) {
      return "Please enter your event city or venue location.";
    }
    if (name === "message" && value.length > MAX_MESSAGE_LENGTH) {
      return `Message must be ${MAX_MESSAGE_LENGTH} characters or less.`;
    }
    return "";
  }

  function handleBlur(name: string, value: string) {
    const err = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: err }));
  }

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

    const nextErrors: Record<string, string> = {
      fullName: validateField("fullName", fullName),
      mobile: validateField("mobile", mobile),
      email: validateField("email", email),
      eventLocation: validateField("eventLocation", eventLocation),
      message: validateField("message", message),
      consent: consent
        ? ""
        : "Please agree to be contacted regarding your enquiry.",
    };

    const hasErrors = Object.values(nextErrors).some(Boolean);
    if (hasErrors) {
      setErrors(nextErrors);
      toast.error("Please review the highlighted fields.");
      return;
    }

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
        return;
      }

      setSubmittedWhatsappUrl(buildWhatsappUrl());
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
      <div className="bg-ivory/50 border border-royal/15 p-8 sm:p-10 text-center">
        <CheckCircle2
          className="h-12 w-12 text-gold-text mx-auto"
          strokeWidth={1.5}
        />
        <h3 className="mt-4 font-display text-3xl text-royal">
          Thank You, {fullName}
        </h3>
        <p className="mt-3 text-sm text-charcoal/80 font-light leading-relaxed max-w-md mx-auto">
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
              setErrors({});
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
    <form onSubmit={handleSubmit} noValidate className="space-y-7">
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
        <div className="space-y-1.5">
          <Label
            htmlFor="fullName"
            className="text-[11px] uppercase tracking-[0.18em] text-royal/80"
          >
            Full Name *
          </Label>
          <Input
            id="fullName"
            required
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "err-fullName" : undefined}
            placeholder="Your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            onBlur={(e) => handleBlur("fullName", e.target.value)}
            className={underlineFieldClass}
          />
          {errors.fullName ? (
            <p id="err-fullName" className="text-xs text-red-700">
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="mobile"
            className="text-[11px] uppercase tracking-[0.18em] text-royal/80"
          >
            Mobile Number *
          </Label>
          <Input
            id="mobile"
            type="tel"
            required
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? "err-mobile" : undefined}
            placeholder="+91 98200 00000"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            onBlur={(e) => handleBlur("mobile", e.target.value)}
            className={underlineFieldClass}
          />
          {errors.mobile ? (
            <p id="err-mobile" className="text-xs text-red-700">
              {errors.mobile}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
        <div className="space-y-1.5">
          <Label
            htmlFor="email"
            className="text-[11px] uppercase tracking-[0.18em] text-royal/80"
          >
            Email Address *
          </Label>
          <Input
            id="email"
            type="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "err-email" : undefined}
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={(e) => handleBlur("email", e.target.value)}
            className={underlineFieldClass}
          />
          {errors.email ? (
            <p id="err-email" className="text-xs text-red-700">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="eventDate"
            className="text-[11px] uppercase tracking-[0.18em] text-royal/80"
          >
            Event Date
          </Label>
          <Input
            id="eventDate"
            type="date"
            min={today}
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className={underlineFieldClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
        <div className="space-y-1.5">
          <Label
            htmlFor="eventType"
            className="text-[11px] uppercase tracking-[0.18em] text-royal/80"
          >
            Event Type *
          </Label>
          <Select
            value={eventType}
            onValueChange={(val) => {
              if (val) setEventType(val);
            }}
          >
            <SelectTrigger
              id="eventType"
              className="w-full h-10 rounded-none border-0 border-b border-royal/25 bg-transparent px-0 text-sm text-charcoal shadow-none focus:ring-0 focus:border-gold"
            >
              <SelectValue placeholder="Select event type" />
            </SelectTrigger>
            <SelectContent className="bg-cream border-royal/20 text-charcoal rounded-none">
              {EVENT_TYPES.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label
            htmlFor="serviceRequired"
            className="text-[11px] uppercase tracking-[0.18em] text-royal/80"
          >
            Service Required *
          </Label>
          <Select
            value={serviceRequired}
            onValueChange={(val) => {
              if (val) setServiceRequired(val);
            }}
          >
            <SelectTrigger
              id="serviceRequired"
              className="w-full h-10 rounded-none border-0 border-b border-royal/25 bg-transparent px-0 text-sm text-charcoal shadow-none focus:ring-0 focus:border-gold"
            >
              <SelectValue placeholder="Select service" />
            </SelectTrigger>
            <SelectContent className="bg-cream border-royal/20 text-charcoal rounded-none">
              {serviceList.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label
          htmlFor="eventLocation"
          className="text-[11px] uppercase tracking-[0.18em] text-royal/80"
        >
          Event Location / Venue City *
        </Label>
        <Input
          id="eventLocation"
          required
          aria-invalid={Boolean(errors.eventLocation)}
          aria-describedby={
            errors.eventLocation ? "err-eventLocation" : undefined
          }
          placeholder="e.g., Udaipur, Jaipur, Mumbai, Delhi NCR"
          value={eventLocation}
          onChange={(e) => setEventLocation(e.target.value)}
          onBlur={(e) => handleBlur("eventLocation", e.target.value)}
          className={underlineFieldClass}
        />
        {errors.eventLocation ? (
          <p id="err-eventLocation" className="text-xs text-red-700">
            {errors.eventLocation}
          </p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <Label
            htmlFor="message"
            className="text-[11px] uppercase tracking-[0.18em] text-royal/80"
          >
            Message
          </Label>
          <span
            className={`text-[11px] tabular-nums ${
              message.length >= MAX_MESSAGE_LENGTH
                ? "text-red-700 font-medium"
                : "text-charcoal/60"
            }`}
          >
            {message.length} / {MAX_MESSAGE_LENGTH}
          </span>
        </div>
        <Textarea
          id="message"
          rows={3}
          maxLength={MAX_MESSAGE_LENGTH}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "err-message" : undefined}
          placeholder="Tell us about your venue, celebrations, or preferred fragrance mood..."
          value={message}
          onChange={(e) => {
            const next = e.target.value.slice(0, MAX_MESSAGE_LENGTH);
            setMessage(next);
            if (errors.message) {
              setErrors((prev) => ({
                ...prev,
                message: validateField("message", next),
              }));
            }
          }}
          className={underlineFieldClass}
        />
        {errors.message ? (
          <p id="err-message" className="text-xs text-red-700">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-1">
        <label className="flex items-start gap-2.5 text-xs text-charcoal/80 font-light cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              if (e.target.checked) {
                setErrors((prev) => ({ ...prev, consent: "" }));
              }
            }}
            className="mt-0.5"
          />
          <span>
            I consent to MEHKAM LUXE contacting me via phone, email, or WhatsApp
            regarding this event enquiry.
          </span>
        </label>
        {errors.consent ? (
          <p className="text-xs text-red-700">{errors.consent}</p>
        ) : null}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row gap-3">
        <Button
          type="submit"
          disabled={submitting}
          className="btn-royal flex-1 h-auto disabled:opacity-60"
        >
          <Send className="h-4 w-4" />
          <span>{submitting ? "Submitting..." : "Submit Your Enquiry"}</span>
        </Button>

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
