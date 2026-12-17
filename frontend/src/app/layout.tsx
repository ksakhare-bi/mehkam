import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Cormorant_Garamond, Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import Script from "next/script";
import { Toaster } from "@/components/ui/sonner";
import { NavigationLoader } from "@/components/layout/NavigationLoader";
import { ClickBurstOverlay } from "@/components/layout/ClickBurstOverlay";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { DEFAULT_SITE_CONTACT } from "@/lib/site-defaults";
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

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#49313A",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Where Royal Traditions Meet the Art of Fragrance`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Luxury Indian event fragrance house crafting bespoke ambient scenting for royal weddings, corporate events, festivals, and private celebrations across India.",
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Luxury Event Services",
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
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Bespoke Event Fragrance Experiences`,
    description:
      "Designing and installing bespoke ambient scenting for weddings, corporate gatherings, festivals, and private celebrations across India.",
    images: [
      {
        url: "/images/hero-our-services.jpg",
        width: 1200,
        height: 675,
        alt: `${SITE_NAME} — Luxury Event Fragrance Experiences`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Bespoke Event Fragrance Experiences`,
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
    "@graph": [
      {
        "@type": "WebSite",
        name: SITE_NAME,
        url: SITE_URL,
      },
      {
        "@type": "LocalBusiness",
        name: SITE_NAME,
        description:
          "Luxury event fragrance experience brand designing and installing bespoke ambient scenting for weddings, corporate events, festivals, and private celebrations.",
        url: SITE_URL,
        logo: `${SITE_URL}/images/main-logo.png`,
        image: `${SITE_URL}/images/hero-our-services.jpg`,
        areaServed: "India",
        priceRange: "$$$$",
        sameAs: [DEFAULT_SITE_CONTACT.instagramUrl],
        serviceType: [
          "Wedding Fragrance Experiences",
          "Corporate Event Scenting",
          "Festival & Celebration Scenting",
          "Private Party Fragrance Atmospheres",
        ],
      },
    ],
  };

  return (
    <html
      lang="en"
      data-type="service"
      className={`${cormorant.variable} ${sans.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-TQ6WVHDH"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        <meta name="page-type" content="service" />
        <meta name="site-kind" content="other" />
        <link
          rel="preconnect"
          href="https://res.cloudinary.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
      <body className="min-h-full flex flex-col bg-cream text-charcoal selection:bg-gold/30 selection:text-charcoal">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-gold focus:text-charcoal focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-[0.15em]"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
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
        <Suspense fallback={null}>
          <NavigationLoader />
        </Suspense>
        <ClickBurstOverlay />
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
