/** Free Unsplash hero images  -  high quality, marketing/solar/business themed */
export const PAGE_HERO_IMAGES = {
  "how-it-works": {
    src: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=80",
    alt: "Solar panels on a residential roof at sunset",
  },
  results: {
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    alt: "Analytics dashboard with growth charts on a laptop",
  },
  "who-we-help": {
    src: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1400&q=80",
    alt: "Solar installation team working on rooftop panels",
  },
  pricing: {
    src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
    alt: "Business professional reviewing pricing and analytics",
  },
  about: {
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80",
    alt: "Creative team collaborating in a modern office",
  },
  faq: {
    src: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=80",
    alt: "Consultation meeting in a bright workspace",
  },
  "book-a-call": {
    src: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1400&q=80",
    alt: "Strategy call in a professional setting",
  },
  contact: {
    src: "https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=1400&q=80",
    alt: "Customer support team ready to help",
  },
  privacy: {
    src: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1400&q=80",
    alt: "Documents and compliance paperwork",
  },
  terms: {
    src: "https://images.unsplash.com/photo-1589829545855-d1d08cbce953?auto=format&fit=crop&w=1400&q=80",
    alt: "Legal documents on a desk",
  },
  "solar-leads": {
    src: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1400&q=80",
    alt: "Solar farm with panels under blue sky",
  },
} as const;

/** Segment visuals for the Who We Help page */
export const WHO_WE_HELP_SEGMENT_IMAGES = {
  dealers: {
    src: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80",
    alt: "Residential solar panels on a home rooftop",
  },
  epc: {
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
    alt: "Solar EPC team collaborating on a project plan",
  },
  installers: {
    src: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80",
    alt: "Solar installation crew working on rooftop panels",
  },
  commercial: {
    src: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=900&q=80",
    alt: "Large commercial solar array on an industrial rooftop",
  },
} as const;

export type PageHeroImageKey = keyof typeof PAGE_HERO_IMAGES;
