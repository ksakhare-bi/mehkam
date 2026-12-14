export interface FaqEntry {
  id: string;
  category:
    | "About"
    | "Services"
    | "Fragrances"
    | "Pricing"
    | "Process"
    | "Locations"
    | "Contact";
  question: string;
  answer: string;
  keywords: string[];
  phrases?: string[];
  followUpIds?: string[];
}

export const CONCIERGE_FAQS: FaqEntry[] = [
  {
    id: "what-is-mehkam",
    category: "About",
    question: "What does MEHKAM LUXE do?",
    answer:
      "MEHKAM LUXE is a luxury Indian event fragrance house. Rather than selling retail perfume bottles, we design and install bespoke ambient scenting experiences for weddings, corporate events, festivals, and private celebrations across India.",
    keywords: [
      "mehkam",
      "company",
      "brand",
      "overview",
      "introduction",
      "essence",
      "business",
    ],
    phrases: [
      "what do you do",
      "about mehkam",
      "who are you",
      "what is mehkam",
      "tell me about",
    ],
    followUpIds: ["services-overview", "pricing-quotes", "how-booking-works"],
  },
  {
    id: "retail-vs-service",
    category: "About",
    question: "Do you sell perfume bottles or diffusion machines?",
    answer:
      "No. MEHKAM LUXE is an end-to-end event fragrance service house, not a retail perfume store or hardware catalog. We handle scent curation, discreet on-site installation, calibration, and management so your venue carries a memorable atmosphere effortlessly.",
    keywords: [
      "bottle",
      "bottles",
      "buy",
      "shop",
      "retail",
      "store",
      "machine",
      "machines",
      "equipment",
      "hardware",
      "ecommerce",
    ],
    phrases: [
      "sell perfume",
      "buy perfume",
      "buy machine",
      "sell bottle",
      "retail store",
    ],
    followUpIds: ["how-setup-works", "services-overview"],
  },
  {
    id: "services-overview",
    category: "Services",
    question: "What event fragrance services do you offer?",
    answer:
      "We curate bespoke fragrance atmospheres for four core categories: 1) Wedding Fragrance Experiences (ceremonies, mandaps, entrances, receptions), 2) Corporate Events (conferences, product launches, exhibitions), 3) Festivals & Celebrations (Diwali soirées, cultural gatherings), and 4) Private Parties (anniversaries, milestone dinners, VIP gatherings).",
    keywords: [
      "service",
      "services",
      "offer",
      "provide",
      "events",
      "experiences",
      "categories",
    ],
    phrases: ["what services", "our services", "types of events"],
    followUpIds: [
      "wedding-fragrance",
      "corporate-events",
      "festivals-private",
      "pricing-quotes",
    ],
  },
  {
    id: "wedding-fragrance",
    category: "Services",
    question: "How do Wedding Fragrance Experiences work?",
    answer:
      "We design distinct scent layers across your wedding journey—from welcoming floral notes at wedding entrances and sacred woods around the mandap to rich, warm compositions for evening receptions, sangeet, and heritage palace courtyards.",
    keywords: [
      "wedding",
      "weddings",
      "mandap",
      "reception",
      "sangeet",
      "haldi",
      "engagement",
      "bride",
      "groom",
      "entrance",
      "palace",
    ],
    phrases: ["wedding fragrance", "wedding scent", "wedding entrance"],
    followUpIds: ["fragrance-families", "pricing-quotes", "how-booking-works"],
  },
  {
    id: "corporate-events",
    category: "Services",
    question: "Do you scent corporate events, offices, or showrooms?",
    answer:
      "Yes. We craft crisp, contemporary atmospheres for conferences, product launches, exhibitions, executive lounges, hotels, offices, showrooms, and luxury retail spaces—eliminating stale indoor air and strengthening brand recall.",
    keywords: [
      "corporate",
      "conference",
      "launch",
      "exhibition",
      "office",
      "offices",
      "showroom",
      "showrooms",
      "hotel",
      "hotels",
      "retail",
      "business",
      "brand",
    ],
    phrases: ["corporate event", "product launch", "office scent"],
    followUpIds: ["fragrance-families", "pricing-quotes", "how-booking-works"],
  },
  {
    id: "festivals-private",
    category: "Services",
    question: "Can I book MEHKAM LUXE for festivals or private parties?",
    answer:
      "Absolutely. We curate rich traditional botanicals for Diwali soirées, cultural celebrations, and community gatherings, as well as intimate, personalised fragrance atmospheres for anniversaries, milestone birthdays, and VIP dinners.",
    keywords: [
      "festival",
      "festivals",
      "diwali",
      "cultural",
      "private",
      "party",
      "parties",
      "birthday",
      "anniversary",
      "dinner",
      "gathering",
    ],
    phrases: ["private party", "private celebration", "festival event"],
    followUpIds: ["fragrance-families", "pricing-quotes"],
  },
  {
    id: "fragrance-families",
    category: "Fragrances",
    question: "What fragrance families and notes are available?",
    answer:
      "Our collection spans five signature families:\n• Floral: Rose, Jasmine, Lavender\n• Woody: Sandalwood, Cedarwood\n• Oriental: Oud, Amber, Musk\n• Fresh: Citrus, Green Tea, Aquatic\n• Sweet: Vanilla, Caramel, Warm Spices\nEach profile is tailored to your venue and time of day.",
    keywords: [
      "fragrance",
      "fragrances",
      "scent",
      "scents",
      "notes",
      "family",
      "families",
      "floral",
      "woody",
      "oriental",
      "fresh",
      "sweet",
      "rose",
      "jasmine",
      "lavender",
      "sandalwood",
      "cedarwood",
      "oud",
      "amber",
      "musk",
      "citrus",
      "vanilla",
      "mogra",
      "collection",
      "product",
      "products",
    ],
    phrases: [
      "fragrance collection",
      "fragrance families",
      "what scents",
      "product information",
    ],
    followUpIds: ["custom-scent", "pricing-quotes"],
  },
  {
    id: "custom-scent",
    category: "Fragrances",
    question: "Can we customise a fragrance for our event theme?",
    answer:
      "Yes. Every event has its own identity. During consultation, we align fragrance notes with your décor, season, indoor or open-air layout, and occasion mood—whether you want serene morning florals or opulent evening oud and amber.",
    keywords: [
      "custom",
      "customise",
      "customize",
      "personalised",
      "personalized",
      "bespoke",
      "theme",
      "signature",
      "tailored",
    ],
    phrases: ["custom fragrance", "custom scent", "personalised experience"],
    followUpIds: ["how-booking-works", "pricing-quotes"],
  },
  {
    id: "how-setup-works",
    category: "Process",
    question: "How is the fragrance diffused at the venue?",
    answer:
      "We use modern, discreet, whisper-quiet diffusion systems calibrated to disperse a fine, residue-free micro-mist evenly across grand ballrooms, open-air courtyards, and mandaps—with zero harsh smoke or propellant.",
    keywords: [
      "setup",
      "install",
      "installation",
      "diffusion",
      "diffuse",
      "technology",
      "residue",
      "smoke",
      "quiet",
      "open",
      "outdoor",
      "indoor",
      "courtyard",
      "ballroom",
    ],
    phrases: ["how does it work", "how it works", "fragrance setup"],
    followUpIds: ["how-booking-works", "locations"],
  },
  {
    id: "pricing-quotes",
    category: "Pricing",
    question: "What are your prices and packages?",
    answer:
      "MEHKAM LUXE provides custom quotations tailored to your celebration rather than fixed pricing. Quotes depend on:\n• Event type and schedule\n• Venue size and number of scent zones\n• Event duration\n• Chosen fragrance profile\nShare your event date and city via Contact Us or WhatsApp for a tailored quote.",
    keywords: [
      "price",
      "prices",
      "pricing",
      "cost",
      "costs",
      "rate",
      "rates",
      "package",
      "packages",
      "quote",
      "quotation",
      "budget",
      "fee",
      "fees",
      "charge",
      "charges",
      "how much",
    ],
    phrases: [
      "how much",
      "price list",
      "pricing details",
      "get a quote",
      "product prices",
      "what is the pricing",
      "what is the price",
      "what are your prices",
    ],
    followUpIds: ["how-booking-works", "contact-channels"],
  },
  {
    id: "how-booking-works",
    category: "Process",
    question: "How does the booking process work?",
    answer:
      "Our process has four simple steps: 1) Understand Your Requirements (event type, venue layout, guest flow), 2) Select Your Fragrance Experience (curated scent profiles), 3) Plan the Fragrance Setup (zone mapping & planner coordination), and 4) Experience the Difference (seamless on-site execution).",
    keywords: [
      "book",
      "booking",
      "process",
      "step",
      "steps",
      "reserve",
      "reservation",
      "timeline",
      "consultation",
      "enquire",
      "enquiry",
    ],
    phrases: ["how booking works", "how to book", "booking process"],
    followUpIds: ["pricing-quotes", "locations", "contact-channels"],
  },
  {
    id: "locations",
    category: "Locations",
    question: "Which cities and locations do you serve?",
    answer:
      "MEHKAM LUXE operates out of Jaipur and Mumbai and serves destination venues across India—including Udaipur, Jaipur, Jodhpur, Delhi NCR, Mumbai, Goa, and luxury heritage properties nationwide.",
    keywords: [
      "location",
      "locations",
      "city",
      "cities",
      "where",
      "india",
      "jaipur",
      "udaipur",
      "jodhpur",
      "delhi",
      "ncr",
      "mumbai",
      "goa",
      "destination",
      "travel",
      "area",
      "coverage",
    ],
    phrases: ["service locations", "which cities", "where are you located"],
    followUpIds: ["how-booking-works", "contact-channels"],
  },
  {
    id: "contact-channels",
    category: "Contact",
    question: "How can I contact MEHKAM LUXE directly?",
    answer:
      "You can reach our team directly through:\n• WhatsApp: Instant event enquiry\n• Instagram: @mehkamluxe\n• Email: hello@mehkamluxe.com\n• Phone: +91 98200 00000\nYou can also submit your event details on our Contact Us page.",
    keywords: [
      "contact",
      "phone",
      "call",
      "number",
      "email",
      "whatsapp",
      "instagram",
      "reach",
      "connect",
      "talk",
      "dm",
    ],
    phrases: ["contact details", "phone number", "email address", "talk to someone"],
    followUpIds: ["pricing-quotes", "how-booking-works"],
  },
];

export const QUICK_FAQ_IDS = [
  "services-overview",
  "pricing-quotes",
  "fragrance-families",
  "how-booking-works",
  "locations",
];

const STOP_WORDS = new Set([
  "the",
  "is",
  "are",
  "was",
  "were",
  "do",
  "does",
  "did",
  "what",
  "which",
  "who",
  "whom",
  "whose",
  "can",
  "could",
  "would",
  "should",
  "will",
  "for",
  "and",
  "with",
  "from",
  "your",
  "you",
  "our",
  "we",
  "they",
  "their",
  "this",
  "that",
  "these",
  "those",
  "have",
  "has",
  "had",
  "tell",
  "me",
  "please",
  "give",
  "need",
  "want",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));
}

export function findFaqMatch(query: string): FaqEntry | null {
  const normalized = query.toLowerCase().trim();
  if (!normalized) return null;

  const tokens = tokenize(normalized);
  if (tokens.length === 0) return null;

  let bestEntry: FaqEntry | null = null;
  let bestScore = 0;

  for (const entry of CONCIERGE_FAQS) {
    let score = 0;

    if (entry.phrases) {
      for (const phrase of entry.phrases) {
        if (normalized.includes(phrase)) {
          score += 6;
        }
      }
    }

    for (const token of tokens) {
      if (entry.keywords.includes(token)) {
        score += 3;
      } else if (
        entry.keywords.some((kw) => kw.startsWith(token) && token.length >= 4)
      ) {
        score += 1.5;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  return bestScore >= 3 ? bestEntry : null;
}
