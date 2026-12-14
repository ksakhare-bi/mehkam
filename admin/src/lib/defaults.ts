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
  phone: "+91 98200 00000",
  whatsappNumber: "919820000000",
  email: "hello@mehkamluxe.com",
  instagramHandle: "@mehkamluxe",
  instagramUrl: "https://instagram.com/mehkamluxe",
  businessAddress: "Jaipur & Mumbai, India",
  serviceLocations:
    "Udaipur, Jaipur, Jodhpur, Delhi NCR, Mumbai, Goa & Destination Venues Across India",
};

export const DEFAULT_SERVICES = [
  {
    id: "weddings",
    slug: "weddings",
    numberLabel: "SERVICE 01",
    title: "Wedding Fragrance Experiences",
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
    id: "festivals",
    slug: "festivals",
    numberLabel: "SERVICE 03",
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
  {
    id: "private",
    slug: "private",
    numberLabel: "SERVICE 04",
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
];

export const DEFAULT_EXPERIENCES = [
  {
    id: "wedding-venue",
    slug: "wedding-venue",
    title: "Wedding Venue Fragrance Experiences",
    description:
      "Harmonious fragrance layering across palace courtyards, heritage halls, and outdoor mandaps so the entire celebration carries a cohesive royal signature.",
    suitableEvents: ["Palace Weddings", "Heritage Havelis", "Destination Resorts"],
    selectionApproach:
      "Matched to floral decor, time of day, and open-air or indoor airflow.",
    imageUrl: mediaUrl("/images/service-wedding-mandap.jpg"),
  },
  {
    id: "wedding-entrance",
    slug: "wedding-entrance",
    title: "Wedding Entrance & Welcome Experiences",
    description:
      "Set the emotional tone from the very first step. Guests are greeted by a delicate, welcoming veil of Indian florals and warm woods at arrival foyers.",
    suitableEvents: ["Baraat Welcome", "Mehendi Entryways", "VIP Arrival Lounges"],
    selectionApproach:
      "Bright, uplifting top notes paired with gracious traditional warmth.",
    imageUrl: mediaUrl("/images/wedding-entrance.jpg"),
  },
  {
    id: "reception-celebration",
    slug: "reception-celebration",
    title: "Reception & Celebration Fragrance Experiences",
    description:
      "Sophisticated evening compositions that transition effortlessly from cocktail hour to candlelit dining and late-night celebration.",
    suitableEvents: ["Wedding Receptions", "Sangeet Nights", "Cocktail Galas"],
    selectionApproach:
      "Deep amber, rose, and sandalwood accords suited for evening glamour.",
    imageUrl: mediaUrl("/images/pexels-antonio-lorenzana-bermejo-353570724-18090414.jpg"),
  },
  {
    id: "corporate-venue",
    slug: "corporate-venue",
    title: "Corporate Venue Fragrance Experiences",
    description:
      "Understated, contemporary scent atmospheres designed to enhance brand identity, guest focus, and hospitality in professional environments.",
    suitableEvents: ["Product Launches", "Conferences", "Luxury Exhibitions"],
    selectionApproach: "Clean citrus, green tea, and refined cedarwood profiles.",
    imageUrl: mediaUrl("/images/corporate-event.jpg"),
  },
  {
    id: "festival-special",
    slug: "festival-special",
    title: "Festival & Special Occasion Experiences",
    description:
      "Celebratory atmospheres infused with timeless Indian heritage to create warmth, reverence, and joy for cultural and festive gatherings.",
    suitableEvents: ["Diwali Galas", "Cultural Evenings", "Housewarmings"],
    selectionApproach: "Rich saffron, mogra, oud, and warm spice harmonies.",
    imageUrl: mediaUrl("/images/experience-festival-special.jpg"),
  },
  {
    id: "personalised",
    slug: "personalised",
    title: "Personalised Fragrance Experiences",
    description:
      "One-on-one fragrance curation tailored to your story, guest mood, and venue character—turning personal milestones into lasting sensory memories.",
    suitableEvents: ["Anniversaries", "Milestone Birthdays", "Private Dinners"],
    selectionApproach:
      "Bespoke consultation to pair your preferred scent family with the space.",
    imageUrl: mediaUrl("/images/about-fragrance-stilllife.jpg"),
  },
];

export const DEFAULT_FRAGRANCES = [
  {
    id: "floral",
    name: "Floral",
    slug: "floral",
    family: "Floral",
    scentProfile:
      "Romantic, welcoming, and luminous, making it ideal for wedding entrances, mandaps, and daytime celebrations.",
    topNotes: "Rose",
    middleNotes: "Mogra",
    baseNotes: "Lavender",
    eventApplications: ["Mandaps & Welcome Foyers"],
    imageUrl: mediaUrl("/images/fragrance-floral.jpg"),
    isFeatured: true,
  },
  {
    id: "woody",
    name: "Woody",
    slug: "woody",
    family: "Woody",
    scentProfile:
      "Grounding, regal warmth suited for heritage halls, executive lounges, and intimate dinners.",
    topNotes: "Sandalwood",
    middleNotes: "Cedarwood",
    baseNotes: "Warm Woods",
    eventApplications: ["Heritage Halls & Lounges"],
    imageUrl: mediaUrl("/images/fragrance-woody.jpg"),
    isFeatured: true,
  },
  {
    id: "oriental",
    name: "Oriental",
    slug: "oriental",
    family: "Oriental",
    scentProfile:
      "Opulent evening depth crafted for grand receptions, sangeet nights, and festive galas.",
    topNotes: "Oud",
    middleNotes: "Amber",
    baseNotes: "Musk",
    eventApplications: ["Receptions & Festive Galas"],
    imageUrl: mediaUrl("/images/fragrance-oriental.jpg"),
    isFeatured: true,
  },
  {
    id: "fresh",
    name: "Fresh",
    slug: "fresh",
    family: "Fresh",
    scentProfile:
      "Crisp, uplifting clarity designed for corporate summits, brand launches, and modern spaces.",
    topNotes: "Citrus",
    middleNotes: "Green Tea",
    baseNotes: "Aquatic",
    eventApplications: ["Corporate Summits & Launches"],
    imageUrl: mediaUrl("/images/fragrance-fresh.jpg"),
    isFeatured: true,
  },
  {
    id: "sweet",
    name: "Sweet",
    slug: "sweet",
    family: "Sweet",
    scentProfile:
      "Inviting celebratory warmth for milestone soirées and winter courtyard gatherings.",
    topNotes: "Vanilla",
    middleNotes: "Caramel",
    baseNotes: "Hot Spices",
    eventApplications: ["Private Soirées & Dinners"],
    imageUrl: mediaUrl("/images/fragrance-sweet.jpg"),
    isFeatured: true,
  },
];
