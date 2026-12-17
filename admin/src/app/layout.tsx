import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Inter } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { NavigationLoader } from "@/components/admin/NavigationLoader";
import { ClickBurstOverlay } from "@/components/admin/ClickBurstOverlay";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f172a",
};

export const metadata: Metadata = {
  title: {
    default: "MEHKAM LUXE — Admin CRM",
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
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-slate-50 text-slate-900 selection:bg-slate-200 selection:text-slate-900">
        <Suspense fallback={null}>
          <NavigationLoader />
        </Suspense>
        {children}
        <ClickBurstOverlay />
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
