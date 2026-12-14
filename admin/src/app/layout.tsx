import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Cormorant_Garamond, Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { NavigationLoader } from "@/components/admin/NavigationLoader";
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#49313A",
};

export const metadata: Metadata = {
  title: {
    default: "MEHKAM LUXE — Admin CMS",
    template: "%s | MEHKAM LUXE Admin",
  },
  description:
    "Management portal for MEHKAM LUXE enquiries, fragrances, services, experiences, and site settings.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${sans.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream text-charcoal selection:bg-gold/30 selection:text-charcoal">
        <Suspense fallback={null}>
          <NavigationLoader />
        </Suspense>
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
