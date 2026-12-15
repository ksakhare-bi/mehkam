"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  MessageCircle,
  Send,
  Trash2,
  X,
} from "lucide-react";
import {
  CONCIERGE_FAQS,
  QUICK_FAQ_IDS,
  findFaqMatch,
  type FaqEntry,
} from "@/lib/concierge-faq";
import { playConciergeChime } from "@/lib/sound";
import { InstagramIcon } from "./InstagramIcon";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  followUps?: FaqEntry[];
  recommendSocial?: boolean;
  userQuery?: string;
}

const STORAGE_KEY = "mehkam_concierge_history_v1";

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text: "Hello and welcome to MEHKAM LUXE. How can we help with your upcoming celebration or space? Choose a topic below or type your question.",
  followUps: CONCIERGE_FAQS.filter((f) => QUICK_FAQ_IDS.includes(f.id)),
};

function renderMessageContent(text: string) {
  if (text.includes("\n• ")) {
    const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
    const bulletStart = lines.findIndex((l) => l.startsWith("• "));
    if (bulletStart !== -1) {
      const introLines = lines.slice(0, bulletStart);
      const bulletLines: string[] = [];
      const outroLines: string[] = [];

      for (let i = bulletStart; i < lines.length; i++) {
        if (lines[i].startsWith("• ")) {
          bulletLines.push(lines[i].slice(2).trim());
        } else {
          outroLines.push(lines[i]);
        }
      }

      return (
        <div className="space-y-1.5">
          {introLines.map((line, i) => (
            <p key={`in-${i}`}>{line}</p>
          ))}
          <ul className="space-y-1 list-disc pl-4">
            {bulletLines.map((item, idx) => (
              <li key={idx} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
          {outroLines.map((line, i) => (
            <p key={`out-${i}`}>{line}</p>
          ))}
        </div>
      );
    }
  }

  const firstIdx = text.search(/\b1\)\s+/);
  if (firstIdx === -1 || !/\b2\)\s+/.test(text)) {
    return text;
  }

  const intro = text.slice(0, firstIdx).trim();
  const listPart = text.slice(firstIdx);
  const rawItems = listPart
    .split(/(?:,\s*(?:and\s+)?|\s+)\b\d+\)\s+/)
    .map((s) => s.replace(/^\d+\)\s+/, "").replace(/[.,\s]+$/, "").trim())
    .filter(Boolean);

  if (rawItems.length < 2) {
    return text;
  }

  return (
    <div>
      {intro ? <p>{intro}</p> : null}
      <ol className="mt-1.5 space-y-1 list-decimal pl-4">
        {rawItems.map((item, idx) => (
          <li key={idx} className="leading-relaxed">
            {item}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ConciergeChat({
  open,
  onClose,
  whatsappNumber,
  instagramUrl,
}: {
  open: boolean;
  onClose: () => void;
  whatsappNumber: string;
  instagramUrl: string;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showEnquiryForm, setShowEnquiryForm] = useState(false);
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [enquiryError, setEnquiryError] = useState("");
  const [leadForm, setLeadForm] = useState({
    fullName: "",
    mobile: "",
    email: "",
    eventLocation: "",
    eventType: "Wedding Fragrance Experiences",
    message: "",
  });

  const scrollRef = useRef<HTMLDivElement>(null);
  const replyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [vvStyle, setVvStyle] = useState<{ top: number; height: number } | null>(
    null
  );

  useEffect(() => {
    if (!open || window.innerWidth >= 640) {
      const resetTimer = setTimeout(() => setVvStyle(null), 0);
      return () => clearTimeout(resetTimer);
    }

    const scrollY = window.scrollY;
    const prevPosition = document.body.style.position;
    const prevTop = document.body.style.top;
    const prevWidth = document.body.style.width;
    const prevOverflow = document.body.style.overflow;

    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";

    const updateViewport = () => {
      if (window.innerWidth >= 640) {
        setVvStyle(null);
        return;
      }
      const vv = window.visualViewport;
      if (vv) {
        setVvStyle({
          top: Math.max(0, vv.offsetTop),
          height: vv.height,
        });
      }
    };

    const rafId = requestAnimationFrame(updateViewport);
    const vv = window.visualViewport;
    vv?.addEventListener("resize", updateViewport);
    vv?.addEventListener("scroll", updateViewport);
    window.addEventListener("resize", updateViewport);

    return () => {
      cancelAnimationFrame(rafId);
      vv?.removeEventListener("resize", updateViewport);
      vv?.removeEventListener("scroll", updateViewport);
      window.removeEventListener("resize", updateViewport);

      document.body.style.position = prevPosition;
      document.body.style.top = prevTop;
      document.body.style.width = prevWidth;
      document.body.style.overflow = prevOverflow;
      window.scrollTo(0, scrollY);
    };
  }, [open]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as ChatMessage[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            setMessages(parsed);
          }
        }
      } catch {
        // Ignore storage read errors
      }
    }, 0);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-25)));
    } catch {
      // Ignore storage write errors
    }
  }, [messages]);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, showEnquiryForm, isTyping, vvStyle?.height]);

  if (!open) return null;

  const cleanNumber = whatsappNumber.replace(/\D/g, "") || "917803059021";
  const buildWaUrl = (query?: string) => {
    const text = query
      ? `Hello MEHKAM LUXE, I have a question: ${query}`
      : "Hello MEHKAM LUXE, I'd like to enquire about a bespoke fragrance experience.";
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
  };

  const getFollowUps = (entry: FaqEntry) =>
    entry.followUpIds
      ? CONCIERGE_FAQS.filter((f) => entry.followUpIds?.includes(f.id)).slice(
          0,
          2
        )
      : undefined;

  const queueReply = (
    userText: string,
    reply: Omit<ChatMessage, "id" | "role">
  ) => {
    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: userText },
    ]);
    setIsTyping(true);
    replyTimerRef.current = setTimeout(() => {
      setIsTyping(false);
      playConciergeChime("message");
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          ...reply,
        },
      ]);
    }, 2000);
  };

  const handleFaqClick = (entry: FaqEntry) => {
    if (isTyping) return;
    queueReply(entry.question, {
      text: entry.answer,
      followUps: getFollowUps(entry),
    });
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (isTyping) return;
    const trimmed = input.trim();
    if (!trimmed) return;

    const match = findFaqMatch(trimmed);

    if (match) {
      queueReply(trimmed, {
        text: match.answer,
        followUps: getFollowUps(match),
      });
    } else {
      setLeadForm((prev) => ({
        ...prev,
        message: prev.message || trimmed,
      }));
      queueReply(trimmed, {
        text: "We'd love to assist you personally with that. Please reach out to our team directly on WhatsApp or Instagram, or leave your details below.",
        recommendSocial: true,
        userQuery: trimmed,
      });
    }

    setInput("");
  };

  const handleClear = () => {
    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    setIsTyping(false);
    setMessages([WELCOME_MESSAGE]);
    setShowEnquiryForm(false);
    setEnquirySubmitted(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnquiryError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...leadForm,
          serviceRequired: leadForm.eventType,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setEnquiryError(
          data.error || "Please check your details and try again."
        );
      } else {
        setEnquirySubmitted(true);
        setShowEnquiryForm(false);
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            text: "Thank you. Your enquiry has been saved with our team, and we will reach out shortly. You can also message us on WhatsApp or Instagram anytime.",
          },
        ]);
      }
    } catch {
      setEnquiryError("Unable to save enquiry right now. Please try WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="MEHKAM LUXE Concierge"
      style={
        vvStyle
          ? { top: vvStyle.top, height: vvStyle.height, bottom: "auto" }
          : undefined
      }
      className="fixed inset-0 h-[100dvh] sm:inset-auto sm:bottom-20 sm:right-6 z-50 w-full sm:w-[390px] sm:h-auto sm:max-h-[min(500px,79vh)] flex flex-col bg-cream sm:border sm:border-royal/15 sm:shadow-[0_24px_60px_-15px_rgba(41,35,31,0.35)] rounded-none sm:rounded-2xl overflow-hidden"
    >
      {/* Header */}
      <div className="bg-royal text-cream pt-[max(0.74rem,env(safe-area-inset-top))] pb-2 px-4 sm:py-2.5 sm:px-3.5 flex items-center justify-between border-b border-gold/25 shrink-0">
        <div className="flex items-center gap-2">
          <Image
            src="/images/main-logo.png"
            alt="MEHKAM LUXE"
            width={48}
            height={48}
            className="h-13 w-13 sm:h-12 sm:w-12 shrink-0 object-fill"
          />
          <div>
            <p className="text-[13px] font-semibold tracking-wide text-cream leading-tight">
              MEHKAM LUXE
            </p>
            <p className="text-[11px] text-cream/75 leading-tight mt-0.5">
              Ask Us Anything
            </p>
          </div>
        </div>
        <div className="flex items-center gap-0.5">
          {messages.length > 1 || showEnquiryForm || enquirySubmitted ? (
            <button
              type="button"
              onClick={handleClear}
              title="Clear conversation"
              aria-label="Clear conversation"
              className="p-1.5 rounded-full text-cream/70 hover:text-cream hover:bg-cream/10 transition-colors cursor-pointer"
            >
              <Trash2 className="h-4 w-4" strokeWidth={1.6} />
            </button>
          ) : null}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close concierge"
            className="p-1.5 rounded-full text-cream/75 hover:text-cream hover:bg-cream/10 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 min-h-0 overflow-y-auto px-3.5 py-3 space-y-2.5 bg-cream"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${
              msg.role === "user" ? "items-end" : "items-start"
            }`}
          >
            <div
              className={`max-w-[86%] px-3 py-2 rounded-2xl leading-relaxed text-xs shadow-xs ${
                msg.role === "user"
                  ? "bg-royal text-cream rounded-br-sm"
                  : "bg-white text-charcoal border border-royal/10 rounded-bl-sm"
              }`}
            >
              {msg.role === "assistant"
                ? renderMessageContent(msg.text)
                : msg.text}
            </div>

            {msg.recommendSocial ? (
              <div className="mt-2 flex flex-wrap gap-1.5">
                <a
                  href={buildWaUrl(msg.userQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-royal text-cream text-[11px] font-medium hover:bg-gold hover:text-charcoal transition-colors shadow-xs"
                >
                  <MessageCircle className="h-3 w-3" />
                  WhatsApp
                </a>
                <a
                  href={instagramUrl || "https://www.instagram.com/mehkam.luxe?cnvx=b24xbWk3NHBldWN3"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-royal text-cream text-[11px] font-medium hover:bg-gold hover:text-charcoal transition-colors shadow-xs"
                >
                  <InstagramIcon className="h-3 w-3" />
                  Instagram
                </a>
                {!enquirySubmitted ? (
                  <button
                    type="button"
                    onClick={() => setShowEnquiryForm(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-royal border border-royal/20 text-[11px] font-medium hover:border-gold transition-colors cursor-pointer shadow-xs"
                  >
                    Leave Details
                  </button>
                ) : null}
              </div>
            ) : null}

            {msg.followUps && msg.followUps.length > 0 ? (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {msg.followUps.map((faq) => (
                  <button
                    key={faq.id}
                    type="button"
                    disabled={isTyping}
                    onClick={() => handleFaqClick(faq)}
                    className="text-left px-2.5 py-1 rounded-full bg-white hover:bg-ivory border border-royal/15 hover:border-gold/60 text-[11px] text-royal font-medium transition-colors cursor-pointer shadow-2xs disabled:opacity-50"
                  >
                    {faq.question}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ))}

        {isTyping ? (
          <div className="flex flex-col items-start" aria-live="polite" aria-label="Typing">
            <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-white border border-royal/10 shadow-xs flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-royal/60 animate-bounce [animation-delay:0ms]" />
              <span className="h-1.5 w-1.5 rounded-full bg-royal/60 animate-bounce [animation-delay:150ms]" />
              <span className="h-1.5 w-1.5 rounded-full bg-royal/60 animate-bounce [animation-delay:300ms]" />
            </div>
          </div>
        ) : null}

        {/* Optional Inline Enquiry History Saver */}
        {showEnquiryForm ? (
          <form
            onSubmit={handleEnquirySubmit}
            className="p-3.5 bg-white border border-royal/15 rounded-2xl space-y-2.5 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-royal">
                Leave Your Enquiry Details
              </p>
              <button
                type="button"
                onClick={() => setShowEnquiryForm(false)}
                className="text-xs text-charcoal/60 hover:text-royal cursor-pointer"
              >
                Cancel
              </button>
            </div>
            <input
              type="text"
              required
              placeholder="Full Name"
              value={leadForm.fullName}
              onChange={(e) =>
                setLeadForm((p) => ({ ...p, fullName: e.target.value }))
              }
              className="w-full px-3 py-2 text-xs bg-cream/60 border border-royal/15 rounded-xl focus:outline-none focus:border-gold"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="tel"
                required
                placeholder="Mobile Number"
                value={leadForm.mobile}
                onChange={(e) =>
                  setLeadForm((p) => ({ ...p, mobile: e.target.value }))
                }
                className="w-full px-3 py-2 text-xs bg-cream/60 border border-royal/15 rounded-xl focus:outline-none focus:border-gold"
              />
              <input
                type="email"
                required
                placeholder="Email"
                value={leadForm.email}
                onChange={(e) =>
                  setLeadForm((p) => ({ ...p, email: e.target.value }))
                }
                className="w-full px-3 py-2 text-xs bg-cream/60 border border-royal/15 rounded-xl focus:outline-none focus:border-gold"
              />
            </div>
            <input
              type="text"
              required
              placeholder="Event City / Venue"
              value={leadForm.eventLocation}
              onChange={(e) =>
                setLeadForm((p) => ({ ...p, eventLocation: e.target.value }))
              }
              className="w-full px-3 py-2 text-xs bg-cream/60 border border-royal/15 rounded-xl focus:outline-none focus:border-gold"
            />
            {enquiryError ? (
              <p className="text-[11px] text-red-700">{enquiryError}</p>
            ) : null}
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2 rounded-xl bg-royal text-cream text-xs font-medium hover:bg-gold hover:text-charcoal transition-colors disabled:opacity-60 cursor-pointer"
            >
              {submitting ? "Saving..." : "Submit Enquiry"}
            </button>
          </form>
        ) : null}

        {enquirySubmitted ? (
          <div className="flex items-center gap-1.5 text-xs text-royal/80 px-1">
            <CheckCircle2 className="h-3.5 w-3.5 text-gold" />
            <span>Enquiry saved with MEHKAM LUXE.</span>
          </div>
        ) : null}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={handleSend}
        className="p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-2.5 bg-white border-t border-royal/10 flex items-center gap-2 shrink-0"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about services, scents, pricing..."
          aria-label="Ask a question"
          className="flex-1 px-4 py-2 sm:px-3 sm:py-1.5 text-base sm:text-xs bg-cream/70 border border-royal/15 rounded-full text-charcoal placeholder:text-charcoal/50 focus:outline-none focus:border-gold"
        />
        <button
          type="submit"
          aria-label="Send question"
          className="flex h-10 w-10 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-royal text-cream hover:bg-gold hover:text-charcoal transition-colors cursor-pointer"
        >
          <Send className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
        </button>
      </form>
    </div>
  );
}
