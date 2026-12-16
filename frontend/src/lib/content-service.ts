import { cache } from "react";
import { unstable_cache } from "next/cache";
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
import { GalleryVideoModel } from "@/models/GalleryVideo";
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

export interface GalleryVideoItem {
  id: string;
  title: string;
  type: "video";
  url: string;
}

export const DEFAULT_GALLERY_VIDEOS: GalleryVideoItem[] = [
  {
    id: "about-video-1",
    title: "MEHKAM LUXE Celebration Setup",
    type: "video",
    url: mediaUrl("/videos/about-video-1.mp4"),
  },
  {
    id: "about-video-2",
    title: "Signature Venue Diffusion Engineering",
    type: "video",
    url: mediaUrl("/videos/about-video-2.mp4"),
  },
  {
    id: "about-video-3",
    title: "MEHKAM LUXE On-Site Fragrance Team",
    type: "video",
    url: mediaUrl("/videos/about-video-3.mp4"),
  },
  {
    id: "about-video-4",
    title: "Mandap & Courtyard Scenting",
    type: "video",
    url: mediaUrl("/videos/about-video-4.mp4"),
  },
  {
    id: "about-video-5",
    title: "Grand Stage Fragrance Preparation",
    type: "video",
    url: mediaUrl("/videos/about-video-5.mp4"),
  },
  {
    id: "about-video-6",
    title: "Live Event Fragrance Execution",
    type: "video",
    url: mediaUrl("/videos/about-video-6.mp4"),
  },
  {
    id: "about-video-7",
    title: "Outdoor Walkway Fragrance Diffusion",
    type: "video",
    url: mediaUrl("/videos/about-video-7.mp4"),
  },
  {
    id: "about-video-8",
    title: "Sacred Stage & Mandap Scenting",
    type: "video",
    url: mediaUrl("/videos/about-video-8.mp4"),
  },
  {
    id: "about-video-9",
    title: "Mobile Diffusion Team in Action",
    type: "video",
    url: mediaUrl("/videos/about-video-9.mp4"),
  },
];

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: "weddings",
    slug: "weddings",
    numberLabel: "SERVICE 01",
    title: "Weddings",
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

export const DEFAULT_EXPERIENCES: ExperienceItem[] = [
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

export const DEFAULT_FRAGRANCES: FragranceItem[] = [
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

const fetchSiteSettingsCached = unstable_cache(
  async (): Promise<{ contact: SiteContactInfo; media: SiteMediaInfo }> => {
    const conn = await connectDB();
    if (!conn) {
      return { contact: DEFAULT_SITE_CONTACT, media: DEFAULT_SITE_MEDIA };
    }

    try {
      const doc = await SiteSettingsModel.findOne({ key: "primary" }).lean();
      if (!doc) {
        return { contact: DEFAULT_SITE_CONTACT, media: DEFAULT_SITE_MEDIA };
      }
      return {
        contact: {
          brandName: doc.brandName || DEFAULT_SITE_CONTACT.brandName,
          tagline: doc.tagline || DEFAULT_SITE_CONTACT.tagline,
          phone: doc.phone || DEFAULT_SITE_CONTACT.phone,
          whatsappNumber:
            doc.whatsappNumber || DEFAULT_SITE_CONTACT.whatsappNumber,
          email: doc.email || DEFAULT_SITE_CONTACT.email,
          instagramHandle:
            doc.instagramHandle || DEFAULT_SITE_CONTACT.instagramHandle,
          instagramUrl: doc.instagramUrl || DEFAULT_SITE_CONTACT.instagramUrl,
          businessAddress:
            doc.businessAddress || DEFAULT_SITE_CONTACT.businessAddress,
          serviceLocations:
            doc.serviceLocations || DEFAULT_SITE_CONTACT.serviceLocations,
        },
        media: {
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
          contactHeroUrl:
            doc.contactHeroUrl || DEFAULT_SITE_MEDIA.contactHeroUrl,
        },
      };
    } catch {
      return { contact: DEFAULT_SITE_CONTACT, media: DEFAULT_SITE_MEDIA };
    }
  },
  ["site-settings-primary"],
  { revalidate: 60 }
);

const getSiteSettings = cache(() => fetchSiteSettingsCached());

export async function getSiteContact(): Promise<SiteContactInfo> {
  const { contact } = await getSiteSettings();
  return contact;
}

export async function getSiteMedia(): Promise<SiteMediaInfo> {
  const { media } = await getSiteSettings();
  return media;
}

const fetchServicesCached = unstable_cache(
  async (): Promise<ServiceItem[]> => {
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
  },
  ["services-list"],
  { revalidate: 60 }
);

export const getServices = cache(() => fetchServicesCached());

const fetchExperiencesCached = unstable_cache(
  async (): Promise<ExperienceItem[]> => {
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
  },
  ["experiences-list"],
  { revalidate: 60 }
);

export const getExperiences = cache(() => fetchExperiencesCached());

const fetchFragrancesCached = unstable_cache(
  async (): Promise<FragranceItem[]> => {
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
  },
  ["fragrances-list"],
  { revalidate: 60 }
);

export const getFragrances = cache(() => fetchFragrancesCached());

const fetchGalleryVideosCached = unstable_cache(
  async (): Promise<GalleryVideoItem[]> => {
    const conn = await connectDB();
    if (!conn) return DEFAULT_GALLERY_VIDEOS;

    try {
      const docs = await GalleryVideoModel.find({})
        .sort({ order: 1, createdAt: 1 })
        .lean();
      if (!docs.length) return DEFAULT_GALLERY_VIDEOS;
      return docs.map((d) => ({
        id: String(d._id),
        title: d.title,
        type: "video" as const,
        url: d.url,
      }));
    } catch {
      return DEFAULT_GALLERY_VIDEOS;
    }
  },
  ["gallery-videos"],
  { revalidate: 60 }
);

export const getGalleryVideos = cache(() => fetchGalleryVideosCached());
