import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import Script from "next/script";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mehkamluxe.com";
const gaId = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MEHKAM LUXE — Where Royal Traditions Meet the Art of Fragrance",
    template: "%s | MEHKAM LUXE",
  },
  description:
    "Luxury Indian event fragrance house crafting bespoke ambient scenting for royal weddings, corporate events, festivals, and private celebrations across India.",
  keywords: [
    "MEHKAM LUXE",
    "luxury event fragrance India",
    "wedding fragrance experience",
    "ambient venue scenting",
    "corporate event scenting",
    "royal Indian fragrance house",
    "bespoke event scenting",
  ],
  authors: [{ name: "MEHKAM LUXE" }],
  creator: "MEHKAM LUXE",
  publisher: "MEHKAM LUXE",
  category: "Luxury Event Services",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "MEHKAM LUXE",
    title: "MEHKAM LUXE — Bespoke Event Fragrance Experiences",
    description:
      "Designing and installing bespoke ambient scenting for weddings, corporate gatherings, festivals, and private celebrations across India.",
    images: [
      {
        url: "/images/hero-our-services.jpg",
        width: 1200,
        height: 675,
        alt: "MEHKAM LUXE — Luxury Event Fragrance Experiences",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MEHKAM LUXE — Bespoke Event Fragrance Experiences",
    description: "Where Royal Traditions Meet the Art of Fragrance.",
    images: ["/images/hero-our-services.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "MEHKAM LUXE",
    description:
      "Luxury event fragrance experience brand designing and installing bespoke ambient scenting for weddings, corporate events, festivals, and private celebrations.",
    url: siteUrl,
    logo: `${siteUrl}/images/main-logo.png`,
    image: `${siteUrl}/images/hero-our-services.jpg`,
    areaServed: "India",
    priceRange: "$$$$",
    serviceType: [
      "Wedding Fragrance Experiences",
      "Corporate Event Scenting",
      "Festival & Celebration Scenting",
      "Private Party Fragrance Atmospheres",
    ],
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${sans.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-charcoal selection:bg-gold/30 selection:text-charcoal">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-gold focus:text-charcoal focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-[0.15em]"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
