import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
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

const heading = Red_Hat_Display({
  variable: "--font-heading",
  subsets: ["latin"],
});

const text = Red_Hat_Text({
  variable: "--font-text",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Scale Logic Studio — Meta Ads That Bring Bookings, Orders & Visits",
    template: "%s | Scale Logic Studio",
  },
  description:
    "Meta ads for solar, real estate, e-commerce, travel, education and healthcare businesses. Real bookings and orders, not junk leads. You own everything.",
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
    <html lang="en" className={`${heading.variable} ${text.variable}`}>
      <body className="min-h-screen pb-[73px] md:pb-0">
        <MetaPixel />
        <BookCallProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <MobileBar />
          <WhatsAppFloat />
          <CookieConsent />
        </BookCallProvider>
      </body>
    </html>
  );
}
