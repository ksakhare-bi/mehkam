import mediaManifest from "./cloudinary-media.json";

const MEDIA_MAP = mediaManifest as Record<
  string,
  { url: string; publicId: string }
>;

export function mediaUrl(localPath: string): string {
  return MEDIA_MAP[localPath]?.url || localPath;
}

export const DEFAULT_SITE_CONTACT = {
  brandName: "MEHKAM LUXE",
  tagline: "Where Royal Traditions Meet the Art of Fragrance.",
  phone: "+91 78030 59021",
  whatsappNumber: "917803059021",
  email: "Mehkam.luxe@gmail.com",
  instagramHandle: "@mehkam.luxe",
  instagramUrl: "https://www.instagram.com/mehkam.luxe?cnvx=b24xbWk3NHBldWN3",
  businessAddress:
    "111, Devraj Complex, Opp. Sapna Sangeeta, Indore, India 452001",
  serviceLocations: "Indore | Pan India",
};

export const DEFAULT_SERVICES = [
  {
    id: "weddings",
    slug: "weddings",
    numberLabel: "SERVICE 01",
    title: "Weddings",
    shortDescription:
      "Bespoke atmospheric scenting for royal wedding ceremonies, mandaps, receptions, and multi-day celebrations.",
    fullDescription:
      "Create unforgettable fragrance atmospheres across every chapter of a wedding—from the welcoming warmth of the baraat and floral richness of the pheras to the regal elegance of the evening reception. Each celebration is thoughtfully paired with fragrances that complement your decor, season, and venue architecture.",
    highlights: [
      "Welcome & Entrance Scenting",
      "Mandap & Ceremony Atmospheres",
      "Sangeet & Reception Experiences",
      "Discreet Venue-Wide Diffusion",
    ],
    imageUrl: mediaUrl("/images/service-wedding-mandap.jpg"),
  },
  {
    id: "corporate",
    slug: "corporate",
    numberLabel: "SERVICE 02",
    title: "Corporate Events",
    shortDescription:
      "Refined scent environments for conferences, luxury product launches, exhibitions, and executive gatherings.",
    fullDescription:
      "Elevate brand perception and guest comfort at conferences, flagship launches, gallery previews, and gala dinners. Our corporate fragrance experiences are calibrated to feel crisp, inviting, and memorable without ever overpowering conversation.",
    highlights: [
      "Luxury Product Launches",
      "Conferences & Executive Summits",
      "Exhibitions & Brand Pavilions",
      "Gala Dinners & Award Evenings",
    ],
    imageUrl: mediaUrl("/images/corporate-event.jpg"),
  },
  {
    id: "private",
    slug: "private",
    numberLabel: "SERVICE 03",
    title: "Private Parties",
    shortDescription:
      "Personalised fragrance atmospheres for milestone birthdays, anniversaries, and intimate residence soirées.",
    fullDescription:
      "Transform private residences, garden lawns, and boutique venues into deeply personal sensory spaces. Whether hosting an intimate anniversary dinner or a milestone birthday celebration, every note is selected to reflect your personal taste.",
    highlights: [
      "Milestone Birthdays & Anniversaries",
      "Intimate Residence Soirées",
      "Bespoke Host Scent Consultation",
      "Seamless & Quiet Setup",
    ],
    imageUrl: mediaUrl("/images/celebration-menu.jpg"),
  },
  {
    id: "festivals",
    slug: "festivals",
    numberLabel: "SERVICE 04",
    title: "Festivals & Celebrations",
    shortDescription:
      "Evocative festive fragrance experiences for Diwali soirées, cultural gatherings, and heritage celebrations.",
    fullDescription:
      "Honour Indian cultural traditions with rich, celebratory aromas crafted for festive evenings, palace courtyards, and community gatherings. Warm woods, sacred florals, and subtle spices evoke timeless hospitality from the moment guests arrive.",
    highlights: [
      "Diwali & Festive Soirées",
      "Cultural & Heritage Gatherings",
      "Courtyard & Mandap Celebrations",
      "Curated Traditional Scent Profiles",
    ],
    imageUrl: mediaUrl("/images/festivals-gala.jpg"),
  },
];

export const DEFAULT_EXPERIENCES = [
  {
    id: "wedding-venue",
    slug: "wedding-venue",
    title: "Wedding Venue Fragrance Experiences",
    description:
      "Every corner of your venue—from open palace courtyards to indoor mandaps—is scented in balanced layers so guests feel a consistent, welcoming royal signature throughout the wedding.",
    suitableEvents: ["Palace Weddings", "Heritage Havelis", "Destination Resorts"],
    selectionApproach:
      "Tailored to your floral decor, ceremony timing, and open-air or indoor airflow.",
    imageUrl: mediaUrl("/images/exp-wedding-venue.jpg"),
  },
  {
    id: "wedding-entrance",
    slug: "wedding-entrance",
    title: "Wedding Entrance & Welcome Experiences",
    description:
      "Give guests an unforgettable first impression as they arrive. Fresh Indian florals and warm woods greet every guest at the baraat, mehendi entrance, and VIP arrival lounge.",
    suitableEvents: ["Baraat Welcome", "Mehendi Entryways", "VIP Arrival Lounges"],
    selectionApproach:
      "Bright floral top notes balanced with warm, traditional Indian woods.",
    imageUrl: mediaUrl("/images/wedding-entrance.jpg"),
  },
  {
    id: "reception-celebration",
    slug: "reception-celebration",
    title: "Reception & Celebration Fragrance Experiences",
    description:
      "Rich evening scents crafted to shift smoothly from cocktail hour to candlelit dining and late-night dancing, keeping the ballroom fresh and inviting all night.",
    suitableEvents: ["Wedding Receptions", "Sangeet Nights", "Cocktail Galas"],
    selectionApproach:
      "Warm amber, rose, and sandalwood blends made for evening gatherings.",
    imageUrl: mediaUrl("/images/pexels-antonio-lorenzana-bermejo-353570724-18090414.jpg"),
  },
  {
    id: "corporate-venue",
    slug: "corporate-venue",
    title: "Corporate Venue Fragrance Experiences",
    description:
      "Clean, subtle scenting that keeps conference halls, product launches, and exhibition booths fresh and comfortable—helping guests stay focused while remembering your brand.",
    suitableEvents: ["Product Launches", "Conferences", "Luxury Exhibitions"],
    selectionApproach:
      "Crisp citrus, green tea, and light cedarwood notes that never overpower.",
    imageUrl: mediaUrl("/images/exp-corporate-venue.jpg"),
  },
  {
    id: "personalised",
    slug: "personalised",
    title: "Personalised Fragrance Experiences",
    description:
      "A bespoke scent chosen just for your celebration. We work with you one-on-one to match your personal taste, guest mood, and home or venue setting.",
    suitableEvents: ["Anniversaries", "Milestone Birthdays", "Private Dinners"],
    selectionApproach:
      "Private scent consultation to pair your favourite notes with the space.",
    imageUrl: mediaUrl("/images/exp-personalised.jpg"),
  },
  {
    id: "festival-special",
    slug: "festival-special",
    title: "Festival & Special Occasion Experiences",
    description:
      "Authentic festive aromas rooted in Indian tradition, filling Diwali soirées, cultural evenings, and family gatherings with warmth, devotion, and celebration.",
    suitableEvents: ["Diwali Galas", "Cultural Evenings", "Housewarmings"],
    selectionApproach: "Traditional saffron, mogra, oud, and warm spice blends.",
    imageUrl: mediaUrl("/images/experience-festival-special.jpg"),
  },
];

export const DEFAULT_FRAGRANCES = [
  {
    id: "rose",
    name: "Rose",
    slug: "rose",
    family: "Floral",
    scentProfile:
      "Velvety, romantic floral sweetness made from fresh rose extracts. Brings an auspicious, welcoming warmth to weddings and entrances.",
    topNotes: "Fresh Rose Extracts",
    middleNotes: "Damask Rose Petals",
    baseNotes: "Warm Floral Musk",
    eventApplications: ["Weddings", "Entrances"],
    imageUrl: mediaUrl("/images/fragrance-floral.jpg"),
    isFeatured: true,
  },
  {
    id: "mogra",
    name: "Mogra",
    slug: "mogra",
    family: "Floral",
    scentProfile:
      "Rich, intoxicating aroma of fresh Indian Sambac Jasmine. Traditional, celebratory, and deeply festive.",
    topNotes: "Fresh Sambac Buds",
    middleNotes: "Indian Mogra",
    baseNotes: "Festive White Floral",
    eventApplications: ["Weddings", "Festivals"],
    imageUrl: mediaUrl("/images/fragrance-mogra.jpg"),
    isFeatured: true,
  },
  {
    id: "lavender",
    name: "Lavender",
    slug: "lavender",
    family: "Fresh",
    scentProfile:
      "Crisp, calming highland lavender blossom balanced with soothing herbal freshness and serene clarity.",
    topNotes: "Highland Lavender",
    middleNotes: "Herbal Freshness",
    baseNotes: "Serene Soft Woods",
    eventApplications: ["Corporate Lounges", "Private Events"],
    imageUrl: mediaUrl("/images/fragrance-lavender.jpg"),
    isFeatured: true,
  },
  {
    id: "jasmine",
    name: "Jasmine",
    slug: "jasmine",
    family: "Floral",
    scentProfile:
      "Luminous, sweet-scented white jasmine delivering an elegant, uplifting, and refined trail.",
    topNotes: "White Jasmine",
    middleNotes: "Exotic White Bloom",
    baseNotes: "Luminous Musk",
    eventApplications: ["Weddings", "Receptions"],
    imageUrl: mediaUrl("/images/fragrance-jasmine.jpg"),
    isFeatured: true,
  },
  {
    id: "sandalwood",
    name: "Sandalwood",
    slug: "sandalwood",
    family: "Woody",
    scentProfile:
      "Creamy, meditative sandalwood heart with smooth balsamic richness and long-lasting earthy warmth.",
    topNotes: "Creamy Sandalwood",
    middleNotes: "Balsamic Heart",
    baseNotes: "Earthy Warmth",
    eventApplications: ["Heritage Venues", "Ceremonies"],
    imageUrl: mediaUrl("/images/fragrance-woody.jpg"),
    isFeatured: true,
  },
  {
    id: "oscar",
    name: "Oscar",
    slug: "oscar",
    family: "Oriental",
    scentProfile:
      "Bold, sophisticated blend of warm amber, subtle spice, and smooth woody notes with commanding presence.",
    topNotes: "Subtle Spice",
    middleNotes: "Warm Amber",
    baseNotes: "Smooth Woody Notes",
    eventApplications: ["Evening Receptions", "Galas"],
    imageUrl: mediaUrl("/images/fragrance-oscar.jpg"),
    isFeatured: true,
  },
  {
    id: "kesar-chandan",
    name: "Kesar Chandan",
    slug: "kesar-chandan",
    family: "Oriental",
    scentProfile:
      "Opulent Kashmiri saffron threads woven into creamy mysore-style sandalwood for a regal, warm, and auspicious aroma.",
    topNotes: "Kashmiri Saffron",
    middleNotes: "Mysore Sandalwood",
    baseNotes: "Regal Warm Woods",
    eventApplications: ["Grand Mandaps", "Royal Ceremonies"],
    imageUrl: mediaUrl("/images/fragrance-oriental.jpg"),
    isFeatured: true,
  },
  {
    id: "khas",
    name: "Khas",
    slug: "khas",
    family: "Woody",
    scentProfile:
      "Deep, cooling vetiver root essence offering earthy, misty green tranquility with refined natural sophistication.",
    topNotes: "Misty Green Leaves",
    middleNotes: "Vetiver Root (Khas)",
    baseNotes: "Cooling Earthy Woods",
    eventApplications: ["Summer Weddings", "Courtyards"],
    imageUrl: mediaUrl("/images/fragrance-khas.jpg"),
    isFeatured: true,
  },
  {
    id: "white-tea-b",
    name: "White tea-B",
    slug: "white-tea-b",
    family: "Fresh",
    scentProfile:
      "Delicate white tea leaves infused with airy citrus mist and soft clean musk for serene, five-star hotel ambiance.",
    topNotes: "Airy Citrus Mist",
    middleNotes: "Delicate White Tea",
    baseNotes: "Soft Clean Musk",
    eventApplications: ["Five-Star Hotels", "Corporate"],
    imageUrl: mediaUrl("/images/fragrance-fresh.jpg"),
    isFeatured: true,
  },
  {
    id: "m21-b",
    name: "M21-B",
    slug: "m21-b",
    family: "Fresh",
    scentProfile:
      "Dynamic, modern aromatic with crisp aquatic-herbal top notes and smooth, confident woody dry-down.",
    topNotes: "Aquatic Herbal",
    middleNotes: "Modern Aromatic Fougere",
    baseNotes: "Confident Woods",
    eventApplications: ["Lifestyle Spaces", "Launches"],
    imageUrl: mediaUrl("/images/fragrance-m21b.jpg"),
    isFeatured: true,
  },
  {
    id: "brut",
    name: "Brut",
    slug: "brut",
    family: "Woody",
    scentProfile:
      "Timeless, invigorating masculine freshness combining zesty citrus, aromatic herbs, and warm oakmoss-wood base notes.",
    topNotes: "Zesty Citrus",
    middleNotes: "Aromatic Herbs",
    baseNotes: "Warm Oakmoss & Wood",
    eventApplications: ["Signature Scenting", "Lounges"],
    imageUrl: mediaUrl("/images/fragrance-brut.jpg"),
    isFeatured: true,
  },
];

export const DEFAULT_GALLERY_VIDEOS = [
  {
    id: "about-video-1",
    title: "MEHKAM LUXE Celebration Setup",
    url: mediaUrl("/videos/about-video-1.mp4"),
    order: 1,
  },
  {
    id: "about-video-2",
    title: "Signature Venue Diffusion Engineering",
    url: mediaUrl("/videos/about-video-2.mp4"),
    order: 2,
  },
  {
    id: "about-video-3",
    title: "MEHKAM LUXE On-Site Fragrance Team",
    url: mediaUrl("/videos/about-video-3.mp4"),
    order: 3,
  },
  {
    id: "about-video-4",
    title: "Mandap & Courtyard Scenting",
    url: mediaUrl("/videos/about-video-4.mp4"),
    order: 4,
  },
  {
    id: "about-video-5",
    title: "Grand Stage Fragrance Preparation",
    url: mediaUrl("/videos/about-video-5.mp4"),
    order: 5,
  },
  {
    id: "about-video-6",
    title: "Live Event Fragrance Execution",
    url: mediaUrl("/videos/about-video-6.mp4"),
    order: 6,
  },
  {
    id: "about-video-7",
    title: "Outdoor Walkway Fragrance Diffusion",
    url: mediaUrl("/videos/about-video-7.mp4"),
    order: 7,
  },
  {
    id: "about-video-8",
    title: "Sacred Stage & Mandap Scenting",
    url: mediaUrl("/videos/about-video-8.mp4"),
    order: 8,
  },
  {
    id: "about-video-9",
    title: "Mobile Diffusion Team in Action",
    url: mediaUrl("/videos/about-video-9.mp4"),
    order: 9,
  },
];


export type SeoPageKey =
  | "home"
  | "services"
  | "about"
  | "experiences"
  | "why"
  | "contact";

export interface SeoPageItem {
  pageKey: SeoPageKey;
  pageName: string;
  path: string;
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  keywords: string[];
}

export const DEFAULT_SEO_PAGES: SeoPageItem[] = [
  {
    pageKey: "home",
    pageName: "Home",
    path: "/",
    title: "MEHKAM LUXE — Where Royal Traditions Meet the Art of Fragrance",
    description:
      "Bespoke ambient scenting & luxury event fragrance experiences for royal weddings, corporate summits, festive galas, and private soirées across India.",
    ogTitle: "MEHKAM LUXE — Bespoke Event Fragrance Experiences",
    ogDescription:
      "Transform celebrations and venues with curated botanical fragrances and discreet ambient diffusion across India.",
    ogImage: "/images/home-hero.png",
    keywords: [
      "MEHKAM LUXE",
      "wedding fragrance India",
      "event scenting",
      "luxury ambient fragrance",
    ],
  },
  {
    pageKey: "services",
    pageName: "Our Services",
    path: "/our-services",
    title: "Our Services | MEHKAM LUXE",
    description:
      "Explore bespoke ambient scenting services for weddings, corporate events, festivals, and private celebrations across India.",
    ogTitle: "Our Services | MEHKAM LUXE",
    ogDescription:
      "Tailored event fragrance experiences for weddings, corporate gatherings, festivals, and private soirées.",
    ogImage: "/images/hero-our-services.jpg",
    keywords: [
      "wedding scenting service",
      "corporate event fragrance",
      "event diffusion India",
    ],
  },
  {
    pageKey: "about",
    pageName: "About Us",
    path: "/about-us",
    title: "About Us | MEHKAM LUXE",
    description:
      "The Story Behind MEHKAM LUXE, transforming celebrations and special occasions through bespoke ambient fragrance.",
    ogTitle: "About Us | MEHKAM LUXE",
    ogDescription:
      "0% alcohol, 100% pure essential oils, and Ayurvedic botanical integrity crafted for unforgettable celebrations.",
    ogImage: "/images/hero-about-us.jpg",
    keywords: [
      "about MEHKAM LUXE",
      "natural event perfumery",
      "botanical event scenting",
    ],
  },
  {
    pageKey: "experiences",
    pageName: "Fragrance Experiences",
    path: "/fragrance-experiences",
    title: "Fragrance Experiences | MEHKAM LUXE",
    description:
      "From grand wedding entrances to intimate dinners, each space receives a fragrance tailored to its mood.",
    ogTitle: "Fragrance Experiences | MEHKAM LUXE",
    ogDescription:
      "Curated scent environments and five signature olfactory families balanced for decor and airflow.",
    ogImage: "/images/hero-fragrance-experiences.jpg",
    keywords: [
      "olfactory experiences",
      "fragrance collections",
      "mandap fragrance",
    ],
  },
  {
    pageKey: "why",
    pageName: "Why Choose Us",
    path: "/why-choose-us",
    title: "Why Choose Us | MEHKAM LUXE",
    description:
      "Discover why planners and hosts trust MEHKAM LUXE for non-staining, IFRA-compliant, whisper-quiet event scenting.",
    ogTitle: "Why Choose Us | MEHKAM LUXE",
    ogDescription:
      "Electric motorized spraying technology, 4-5 hour aroma longevity, and zero-residue botanical formulations.",
    ogImage: "/images/hero-why-choose-us.jpg",
    keywords: [
      "why MEHKAM LUXE",
      "safe event fragrance",
      "non-staining scenting",
    ],
  },
  {
    pageKey: "contact",
    pageName: "Contact Us",
    path: "/contact-us",
    title: "Contact Us | MEHKAM LUXE",
    description:
      "Book a bespoke fragrance consultation for your wedding, corporate event, or private celebration in Indore and across India.",
    ogTitle: "Contact Us | MEHKAM LUXE",
    ogDescription:
      "Connect with MEHKAM LUXE to plan your bespoke celebration fragrance experience.",
    ogImage: "/images/hero-contact-us.jpg",
    keywords: [
      "contact MEHKAM LUXE",
      "book event fragrance",
      "Indore event scenting",
    ],
  },
];
