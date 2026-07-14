import { Archivo, Inter, Space_Mono } from "next/font/google";
import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBar } from "@/components/layout/MobileBar";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { BookCallProvider } from "@/components/book-call/BookCallProvider";
import { MetaPixel } from "@/components/tracking/MetaPixel";
import { CookieConsent } from "@/components/tracking/CookieConsent";
import { BRAND_NAME, SITE_URL } from "@/lib/constants";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Scale Logic Studio — Meta Ads for Solar Businesses That Book Site Visits",
    template: "%s | Scale Logic Studio",
  },
  description:
    "We turn Meta ads into booked solar site visits — not junk form fills. For dealers, EPC, installers & C&I. One business per area. You own everything.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BRAND_NAME,
    url: SITE_URL,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: BRAND_NAME }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${archivo.variable} ${spaceMono.variable} overflow-x-hidden`}>
      <body className="min-h-screen overflow-x-hidden bg-surface pb-[68px] font-sans text-text antialiased md:pb-0">
        <MetaPixel />
        <BookCallProvider>
          <Header />
          <main className="max-w-full overflow-x-hidden">{children}</main>
          <Footer />
          <MobileBar />
          <WhatsAppFloat />
          <CookieConsent />
        </BookCallProvider>
      </body>
    </html>
  );
}
