import mediaManifest from "./cloudinary-media.json";

const MEDIA_MAP = mediaManifest as Record<
  string,
  { url: string; publicId: string }
>;

export function mediaUrl(localPath: string): string {
  return MEDIA_MAP[localPath]?.url || localPath;
}

export interface SiteContactInfo {
  brandName: string;
  tagline: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  businessAddress: string;
  serviceLocations: string;
}

export interface SiteMediaInfo {
  heroVideoUrl: string;
  heroImageUrl: string;
  essenceImageUrl: string;
  aboutHeroUrl: string;
  servicesHeroUrl: string;
  experiencesHeroUrl: string;
  whyHeroUrl: string;
  contactHeroUrl: string;
}

export const DEFAULT_SITE_CONTACT: SiteContactInfo = {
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

export const HERO_FALLBACK_IMAGES = {
  homeHero: mediaUrl("/images/home-hero.png"),
  aboutHero: mediaUrl("/images/hero-about-us.jpg"),
  servicesHero: mediaUrl("/images/hero-our-services.jpg"),
  experiencesHero: mediaUrl("/images/hero-fragrance-experiences.jpg"),
  collectionHero: mediaUrl("/images/fragrance-oriental.jpg"),
  galleryHero: mediaUrl("/images/service-private.jpg"),
  whyHero: mediaUrl("/images/hero-why-choose-us.jpg"),
  contactHero: mediaUrl("/images/hero-contact-us.jpg"),
};

export const HERO_MOBILE_IMAGES = {
  aboutHero: mediaUrl("/images/hero-about-us-mobile.jpg"),
  servicesHero: mediaUrl("/images/hero-our-services-mobile.jpg"),
  experiencesHero: mediaUrl("/images/hero-fragrance-experiences-mobile.jpg"),
  whyHero: mediaUrl("/images/hero-why-choose-us-mobile.jpg"),
  contactHero: mediaUrl("/images/hero-contact-us-mobile.jpg"),
};

export const DEFAULT_SITE_MEDIA: SiteMediaInfo = {
  heroVideoUrl: mediaUrl("/images/hero-video.mp4"),
  heroImageUrl: HERO_FALLBACK_IMAGES.homeHero,
  essenceImageUrl: mediaUrl("/images/essence-mehkam.jpg"),
  aboutHeroUrl: HERO_FALLBACK_IMAGES.aboutHero,
  servicesHeroUrl: HERO_FALLBACK_IMAGES.servicesHero,
  experiencesHeroUrl: HERO_FALLBACK_IMAGES.experiencesHero,
  whyHeroUrl: HERO_FALLBACK_IMAGES.whyHero,
  contactHeroUrl: HERO_FALLBACK_IMAGES.contactHero,
};
