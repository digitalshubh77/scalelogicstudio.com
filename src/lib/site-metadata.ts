import type { Metadata } from "next";
import { BRAND_NAME, SITE_URL } from "@/lib/constants";

const defaultOg = {
  type: "website" as const,
  locale: "en_IN",
  siteName: BRAND_NAME,
  images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: BRAND_NAME }],
};

function pageMeta(title: string, description: string): Metadata {
  return {
    title: { absolute: title },
    description,
    openGraph: { ...defaultOg, title, description, url: SITE_URL },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const siteMetadata = {
  home: pageMeta(
    "Scale Logic Studio — Meta Ads for Solar Businesses That Book Site Visits",
    "We turn Meta ads into booked solar site visits — not junk form fills. For dealers, EPC, installers & C&I. One business per area. You own everything.",
  ),
  howItWorks: pageMeta(
    "How It Works — The Site-Survey Engine™ | Scale Logic Studio",
    "How the Site-Survey Engine turns Meta ads into booked solar site visits: Reach, Filter, Optimize, Respond Fast. You own the account, pixel and data.",
  ),
  results: pageMeta(
    "Results — Cost Per Booked Visit, Measured Live | Scale Logic Studio",
    "We measure cost per booked site visit, not vanity metrics. Honest reporting for solar businesses. We share real numbers on a call, never invented ones.",
  ),
  whoWeHelp: pageMeta(
    "Who We Help — Solar Dealers, EPC, Installers & C&I | Scale Logic Studio",
    "One Site-Survey Engine, adapted for solar dealers, EPC companies, installers and commercial (C&I) solar. Exclusive, in-area booked site visits.",
  ),
  pricing: pageMeta(
    "Pricing — Management Fee + Performance on Booked Visits | Scale Logic Studio",
    "Transparent solar ad pricing: a management fee plus performance tied to booked visits. Ad spend goes directly to Meta, no markup. Real number on a call.",
  ),
  about: pageMeta(
    "About Scale Logic Studio — Solar-Only Meta Ads, Sangli",
    "Solar-only Meta ads studio by Shubham Patil, Sangli. We fixed the logic behind ‘junk’ Facebook leads — booked site visits, not cheap form fills.",
  ),
  contact: pageMeta(
    "Contact Scale Logic Studio — Book a Free Solar Funnel Review",
    "Talk to us about Meta ads and booked site visits for your solar business. WhatsApp, call or email. Reply within hours. One business per area.",
  ),
  privacy: pageMeta(
    "Privacy Policy | Scale Logic Studio (DPDP Act 2023 & Rules 2025)",
    "How Scale Logic Studio collects, uses and protects your personal data under India's Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025.",
  ),
  terms: pageMeta(
    "Terms & Conditions | Scale Logic Studio",
    "Terms governing use of the Scale Logic Studio website and our Meta advertising services for solar businesses. Sangli, Maharashtra jurisdiction.",
  ),
  bookACall: pageMeta(
    "Book a Free Call | Scale Logic Studio",
    "Book a free 30-minute solar funnel review. We'll check area availability and tell you honestly if we're a fit.",
  ),
  thankYou: pageMeta(
    "Thank You | Scale Logic Studio",
    "Thanks for reaching out to Scale Logic Studio. We'll reply on WhatsApp shortly.",
  ),
};
