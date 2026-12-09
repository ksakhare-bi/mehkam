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
  homeHero:
    "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1920&q=80",
  aboutHero:
    "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1920&q=80",
  servicesHero:
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1920&q=80",
  experiencesHero:
    "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1920&q=80",
  collectionHero:
    "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=1920&q=80",
  galleryHero:
    "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1920&q=80",
  whyHero:
    "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=1920&q=80",
  contactHero:
    "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1920&q=80",
};
