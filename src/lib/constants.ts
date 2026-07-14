export const WHATSAPP_PHONE = "918275720252";
export const WHATSAPP_MESSAGE =
  "Hi Scale Logic Studio, I'd like to know if my area is open for solar Meta ads.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
export const PHONE = "+91 82757 20252";
export const PHONE_TEL = "tel:+918275720252";
export const EMAIL = "info.scalelogicstudio@gmail.com";
export const BRAND_NAME = "Scale Logic Studio";
export const SITE_URL = "https://scalelogicstudio.com";
export const LEGAL_UPDATED_DATE = "27 June 2026";

export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL?.trim() ?? "";

/** Main navigation — each item opens its dedicated page */
export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/results", label: "Results" },
  { href: "/who-we-help", label: "Who We Help" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

/** Legacy home section ids (footer scroll on homepage) */
export const HOME_SECTION_IDS = [
  "how-it-works",
  "results",
  "who-we-help",
  "pricing",
  "about",
  "faq",
  "book-a-call",
] as const;

export const TRUST_ITEMS = [
  "You own everything",
  "One business per area",
  "No pressure",
] as const;

export const HOME_TRUST_POINTS = [
  "5+ years running Meta ads",
  "Solar-only focus",
  "One business per area",
  "You own everything",
] as const;

/** Brand color tokens  -  ink + amber + teal */
export const COLORS = {
  ink: "#0B1524",
  inkLight: "#152238",
  surface: "#F8F7F4",
  accent: "#F2A93C",
  accentLight: "#FFC76B",
  accentDeep: "#D98A28",
  signal: "#34C7B5",
  signalDeep: "#1FA898",
  coral: "#FF6B4A",
} as const;
