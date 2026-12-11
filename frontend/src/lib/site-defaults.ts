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
  homeHero: "/images/home-hero.png",
  aboutHero: "/images/hero-about-us.jpg",
  servicesHero: "/images/hero-our-services.jpg",
  experiencesHero: "/images/hero-fragrance-experiences.jpg",
  collectionHero: "/images/fragrance-oriental.jpg",
  galleryHero: "/images/service-private.jpg",
  whyHero: "/images/hero-why-choose-us.jpg",
  contactHero: "/images/hero-contact-us.jpg",
};

export const HERO_MOBILE_IMAGES = {
  aboutHero: "/images/hero-about-us-mobile.jpg",
  servicesHero: "/images/hero-our-services-mobile.jpg",
  experiencesHero: "/images/hero-fragrance-experiences-mobile.jpg",
  whyHero: "/images/hero-why-choose-us-mobile.jpg",
  contactHero: "/images/hero-contact-us-mobile.jpg",
};
