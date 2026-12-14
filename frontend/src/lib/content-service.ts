import { connectDB } from "./db";
import {
  DEFAULT_SITE_CONTACT,
  DEFAULT_SITE_MEDIA,
  mediaUrl,
  type SiteContactInfo,
  type SiteMediaInfo,
} from "./site-defaults";
import { ServiceModel } from "@/models/Service";
import { ExperienceModel } from "@/models/Experience";
import { FragranceModel } from "@/models/Fragrance";
import { GalleryItemModel } from "@/models/GalleryItem";
import { SiteSettingsModel } from "@/models/SiteSettings";

export interface ServiceItem {
  id: string;
  slug: string;
  numberLabel: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  imageUrl: string;
}

export interface ExperienceItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  suitableEvents: string[];
  selectionApproach: string;
  imageUrl: string;
}

export interface FragranceItem {
  id: string;
  name: string;
  slug: string;
  family: "Floral" | "Woody" | "Oriental" | "Fresh" | "Sweet";
  scentProfile: string;
  topNotes: string;
  middleNotes: string;
  baseNotes: string;
  eventApplications: string[];
  imageUrl: string;
  isFeatured: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | "Weddings"
    | "Corporate Events"
    | "Festivals"
    | "Private Celebrations"
    | "Fragrance Installations";
  mediaType: "image" | "video";
  mediaUrl: string;
  thumbnailUrl: string;
  caption: string;
  location: string;
  isInstagramFeatured: boolean;
}

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: "weddings",
    slug: "weddings",
    numberLabel: "SERVICE 01",
    title: "Wedding Fragrance Experiences",
    shortDescription:
      "Bespoke atmospheric scenting for royal wedding ceremonies, mandaps, receptions, and multi-day celebrations.",
    fullDescription:
      "Create unforgettable fragrance atmospheres across every chapter of a wedding, from the welcoming warmth of the baraat and floral richness of the pheras to the regal elegance of the evening reception. Each celebration is thoughtfully paired with fragrances that complement your decor, season, and venue architecture.",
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

export const DEFAULT_EXPERIENCES: ExperienceItem[] = [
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
      "One-on-one fragrance curation tailored to your story, guest mood, and venue character to turn personal milestones into lasting sensory memories.",
    suitableEvents: ["Anniversaries", "Milestone Birthdays", "Private Dinners"],
    selectionApproach:
      "Bespoke consultation to pair your preferred scent family with the space.",
    imageUrl: mediaUrl("/images/about-fragrance-stilllife.jpg"),
  },
];

export const DEFAULT_FRAGRANCES: FragranceItem[] = [
  {
    id: "shahi-gulab",
    name: "Shahi Gulab & Mogra",
    slug: "shahi-gulab-mogra",
    family: "Floral",
    scentProfile: "Velvety royal rose petals layered with fresh evening jasmine.",
    topNotes: "Dewy Petals, Bergamot",
    middleNotes: "Damask Rose, Indian Jasmine (Mogra)",
    baseNotes: "Soft White Musk, Sandalwood",
    eventApplications: ["Wedding Mandap", "Mehendi", "Welcome Foyers"],
    imageUrl: mediaUrl("/images/fragrance-floral.jpg"),
    isFeatured: true,
  },
  {
    id: "mysore-sandalwood",
    name: "Royal Mysore Sandalwood",
    slug: "royal-mysore-sandalwood",
    family: "Woody",
    scentProfile:
      "Creamy, grounding sandalwood balanced with dry Himalayan cedar.",
    topNotes: "Cardamom Mist",
    middleNotes: "Mysore Sandalwood, Cedarwood",
    baseNotes: "Vetiver, Warm Amber",
    eventApplications: [
      "Heritage Ceremonies",
      "Executive Lounges",
      "Festive Soirées",
    ],
    imageUrl: mediaUrl("/images/fragrance-woody.jpg"),
    isFeatured: true,
  },
  {
    id: "darbar-oud",
    name: "Darbar Oud & Amber",
    slug: "darbar-oud-amber",
    family: "Oriental",
    scentProfile:
      "Opulent, smoky agarwood wrapped in golden amber and velvet musk.",
    topNotes: "Saffron Thread, Pink Pepper",
    middleNotes: "Aged Oud, Labdanum",
    baseNotes: "Golden Amber, Musk",
    eventApplications: [
      "Evening Receptions",
      "Sangeet Galas",
      "Diwali Celebrations",
    ],
    imageUrl: mediaUrl("/images/fragrance-oriental.jpg"),
    isFeatured: true,
  },
  {
    id: "verandah-citrus",
    name: "Verandah Citrus & Green Tea",
    slug: "verandah-citrus-green-tea",
    family: "Fresh",
    scentProfile:
      "Crisp morning bergamot, tranquil green tea, and airy aquatic notes.",
    topNotes: "Italian Citrus, Mandarin",
    middleNotes: "Green Tea Leaves, Aquatic Mist",
    baseNotes: "White Cedar",
    eventApplications: [
      "Corporate Conferences",
      "Daytime Brunches",
      "Product Launches",
    ],
    imageUrl: mediaUrl("/images/fragrance-fresh.jpg"),
    isFeatured: true,
  },
  {
    id: "kesar-vanilla",
    name: "Kesar Vanilla & Warm Spices",
    slug: "kesar-vanilla-warm-spices",
    family: "Sweet",
    scentProfile:
      "Inviting Madagascar vanilla softened by caramel and festive spices.",
    topNotes: "Nutmeg, Warm Cinnamon",
    middleNotes: "Caramel Accord, Saffron",
    baseNotes: "Vanilla Bean, Benzoin",
    eventApplications: ["Private Parties", "Winter Receptions", "Dessert Lounges"],
    imageUrl: mediaUrl("/images/fragrance-sweet.jpg"),
    isFeatured: true,
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Palace Courtyard Mandap",
    category: "Weddings",
    mediaType: "image",
    mediaUrl: "/images/pexels-jonathanborba-12031176.jpg",
    thumbnailUrl: "",
    caption: "Layered floral & sandalwood atmosphere for a dusk palace ceremony.",
    location: "Udaipur (Illustrative Showcase)",
    isInstagramFeatured: true,
  },
  {
    id: "gal-2",
    title: "Royal Reception Ballroom",
    category: "Weddings",
    mediaType: "image",
    mediaUrl: "/images/pexels-jonathanborba-12031176.jpg",
    thumbnailUrl: "",
    caption: "Warm amber & rose diffusion curated for an evening reception.",
    location: "Jaipur (Illustrative Showcase)",
    isInstagramFeatured: true,
  },
  {
    id: "gal-3",
    title: "Executive Brand Launch",
    category: "Corporate Events",
    mediaType: "image",
    mediaUrl: "/images/pexels-reiez-35042459.jpg",
    thumbnailUrl: "",
    caption: "Crisp citrus & green tea welcome atmosphere for a luxury showcase.",
    location: "Mumbai (Illustrative Showcase)",
    isInstagramFeatured: true,
  },
  {
    id: "gal-4",
    title: "Diwali Heritage Soirée",
    category: "Festivals",
    mediaType: "image",
    mediaUrl: "/images/pexels-quang-nguyen-vinh-222549-13760395.jpg",
    thumbnailUrl: "",
    caption: "Sacred mogra, saffron, and oud harmonies for festive evenings.",
    location: "Delhi NCR (Illustrative Showcase)",
    isInstagramFeatured: true,
  },
  {
    id: "gal-5",
    title: "Intimate Garden Anniversary",
    category: "Private Celebrations",
    mediaType: "image",
    mediaUrl: "/images/pexels-antonio-lorenzana-bermejo-353570724-18090414.jpg",
    thumbnailUrl: "",
    caption: "Personalised vanilla & white floral notes for a private dinner.",
    location: "Goa (Illustrative Showcase)",
    isInstagramFeatured: false,
  },
  {
    id: "gal-6",
    title: "Discreet Architectural Diffusion",
    category: "Fragrance Installations",
    mediaType: "image",
    mediaUrl: "/images/about-fragrance-stilllife.jpg",
    thumbnailUrl: "",
    caption: "Seamless, concealed placement preserving every visual detail.",
    location: "Jodhpur (Illustrative Showcase)",
    isInstagramFeatured: false,
  },
];

export async function getSiteContact(): Promise<SiteContactInfo> {
  const conn = await connectDB();
  if (!conn) return DEFAULT_SITE_CONTACT;

  try {
    const doc = await SiteSettingsModel.findOne({ key: "primary" }).lean();
    if (!doc) return DEFAULT_SITE_CONTACT;
    return {
      brandName: doc.brandName || DEFAULT_SITE_CONTACT.brandName,
      tagline: doc.tagline || DEFAULT_SITE_CONTACT.tagline,
      phone: doc.phone || DEFAULT_SITE_CONTACT.phone,
      whatsappNumber: doc.whatsappNumber || DEFAULT_SITE_CONTACT.whatsappNumber,
      email: doc.email || DEFAULT_SITE_CONTACT.email,
      instagramHandle:
        doc.instagramHandle || DEFAULT_SITE_CONTACT.instagramHandle,
      instagramUrl: doc.instagramUrl || DEFAULT_SITE_CONTACT.instagramUrl,
      businessAddress:
        doc.businessAddress || DEFAULT_SITE_CONTACT.businessAddress,
      serviceLocations:
        doc.serviceLocations || DEFAULT_SITE_CONTACT.serviceLocations,
    };
  } catch {
    return DEFAULT_SITE_CONTACT;
  }
}

export async function getSiteMedia(): Promise<SiteMediaInfo> {
  const conn = await connectDB();
  if (!conn) return DEFAULT_SITE_MEDIA;

  try {
    const doc = await SiteSettingsModel.findOne({ key: "primary" }).lean();
    if (!doc) return DEFAULT_SITE_MEDIA;
    return {
      heroVideoUrl: doc.heroVideoUrl || DEFAULT_SITE_MEDIA.heroVideoUrl,
      heroImageUrl: doc.heroImageUrl || DEFAULT_SITE_MEDIA.heroImageUrl,
      essenceImageUrl:
        doc.essenceImageUrl || DEFAULT_SITE_MEDIA.essenceImageUrl,
      aboutHeroUrl: doc.aboutHeroUrl || DEFAULT_SITE_MEDIA.aboutHeroUrl,
      servicesHeroUrl:
        doc.servicesHeroUrl || DEFAULT_SITE_MEDIA.servicesHeroUrl,
      experiencesHeroUrl:
        doc.experiencesHeroUrl || DEFAULT_SITE_MEDIA.experiencesHeroUrl,
      whyHeroUrl: doc.whyHeroUrl || DEFAULT_SITE_MEDIA.whyHeroUrl,
      contactHeroUrl: doc.contactHeroUrl || DEFAULT_SITE_MEDIA.contactHeroUrl,
    };
  } catch {
    return DEFAULT_SITE_MEDIA;
  }
}

export async function getServices(): Promise<ServiceItem[]> {
  const conn = await connectDB();
  if (!conn) return DEFAULT_SERVICES;

  try {
    const docs = await ServiceModel.find({ isActive: true })
      .sort({ order: 1, createdAt: 1 })
      .lean();
    if (!docs.length) return DEFAULT_SERVICES;
    return docs.map((d) => {
      const fallback = DEFAULT_SERVICES.find((s) => s.slug === d.slug);
      const useLocalDefault =
        (d.slug === "weddings" ||
          d.slug === "festivals" ||
          d.slug === "private") &&
        fallback &&
        (!d.imageUrl || d.imageUrl.startsWith("/images/"));
      return {
        id: String(d._id),
        slug: d.slug,
        numberLabel: d.numberLabel,
        title: d.title,
        shortDescription: d.shortDescription,
        fullDescription: d.fullDescription,
        highlights: d.highlights || [],
        imageUrl: useLocalDefault ? fallback.imageUrl : d.imageUrl,
      };
    });
  } catch {
    return DEFAULT_SERVICES;
  }
}

export async function getExperiences(): Promise<ExperienceItem[]> {
  const conn = await connectDB();
  if (!conn) return DEFAULT_EXPERIENCES;

  try {
    const docs = await ExperienceModel.find({ isActive: true })
      .sort({ order: 1, createdAt: 1 })
      .lean();
    if (!docs.length) return DEFAULT_EXPERIENCES;
    return docs.map((d) => {
      const fallback = DEFAULT_EXPERIENCES.find((e) => e.slug === d.slug);
      const useLocalDefault =
        fallback && (!d.imageUrl || d.imageUrl.startsWith("/images/"));
      return {
        id: String(d._id),
        slug: d.slug,
        title: d.title,
        description: d.description,
        suitableEvents: d.suitableEvents || [],
        selectionApproach: d.selectionApproach,
        imageUrl: useLocalDefault ? fallback.imageUrl : d.imageUrl,
      };
    });
  } catch {
    return DEFAULT_EXPERIENCES;
  }
}

export async function getFragrances(): Promise<FragranceItem[]> {
  const conn = await connectDB();
  if (!conn) return DEFAULT_FRAGRANCES;

  try {
    const docs = await FragranceModel.find({})
      .sort({ order: 1, createdAt: 1 })
      .lean();
    if (!docs.length) return DEFAULT_FRAGRANCES;
    return docs.map((d) => ({
      id: String(d._id),
      name: d.name,
      slug: d.slug,
      family: d.family as FragranceItem["family"],
      scentProfile: d.scentProfile,
      topNotes: d.topNotes || "",
      middleNotes: d.middleNotes || "",
      baseNotes: d.baseNotes || "",
      eventApplications: d.eventApplications || [],
      imageUrl: d.imageUrl || "",
      isFeatured: Boolean(d.isFeatured),
    }));
  } catch {
    return DEFAULT_FRAGRANCES;
  }
}

export async function getGalleryItems(): Promise<GalleryItem[]> {
  const conn = await connectDB();
  if (!conn) return DEFAULT_GALLERY;

  try {
    const docs = await GalleryItemModel.find({})
      .sort({ order: 1, createdAt: -1 })
      .lean();
    if (!docs.length) return DEFAULT_GALLERY;
    return docs.map((d) => ({
      id: String(d._id),
      title: d.title,
      category: d.category as GalleryItem["category"],
      mediaType: (d.mediaType || "image") as "image" | "video",
      mediaUrl: d.mediaUrl,
      thumbnailUrl: d.thumbnailUrl || "",
      caption: d.caption || "",
      location: d.location || "",
      isInstagramFeatured: Boolean(d.isInstagramFeatured),
    }));
  } catch {
    return DEFAULT_GALLERY;
  }
}
