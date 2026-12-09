import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat, Playfair_Display } from "next/font/google";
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

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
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
    "Luxury Indian event fragrance house crafting bespoke scent atmospheres for royal weddings, corporate gatherings, festivals, and private celebrations.",
  keywords: [
    "MEHKAM LUXE",
    "luxury event fragrance India",
    "wedding fragrance experience",
    "corporate event scenting",
    "royal Indian fragrance house",
    "bespoke event scenting",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "MEHKAM LUXE",
    title: "MEHKAM LUXE — Royal Event Fragrance Experiences",
    description:
      "Creating extraordinary fragrance experiences for weddings, celebrations and special occasions across India.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MEHKAM LUXE — Royal Event Fragrance Experiences",
    description:
      "Where Royal Traditions Meet the Art of Fragrance.",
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
      "Luxury event fragrance experience brand combining traditional Indian royal aesthetics with modern fragrance diffusion solutions.",
    url: siteUrl,
    areaServed: "India",
    priceRange: "$$$$",
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${montserrat.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-charcoal selection:bg-gold/30 selection:text-charcoal">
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
