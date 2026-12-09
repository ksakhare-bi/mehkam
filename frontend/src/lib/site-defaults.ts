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
  aboutHero: "/images/about-fragrance-stilllife.jpg",
  servicesHero: "/images/pexels-jonathanborba-12031176.jpg",
  experiencesHero: "/images/pexels-quang-nguyen-vinh-222549-13760395.jpg",
  collectionHero: "/images/fragrance-oriental.jpg",
  galleryHero: "/images/service-private.jpg",
  whyHero: "/images/fragrance-woody.jpg",
  contactHero: "/images/fragrance-floral.jpg",
};
