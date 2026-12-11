const unsplash = (id: string, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const HERO_IMAGE = {
  src: unsplash("1624397640148-949b1732bb0a", 1800),
  alt: "Installer carrying a solar panel across a rooftop under a clear blue sky",
} as const;

/** Page hero photos (Unsplash) */
export const PAGE_HERO_IMAGES = {
  results: {
    src: unsplash("1551288049-bebda4e38f71"),
    alt: "Analytics dashboard with charts on a screen",
  },
  "who-we-help": {
    src: HERO_IMAGE.src,
    alt: HERO_IMAGE.alt,
  },
  pricing: {
    src: unsplash("1460925895917-afdab827c52f"),
    alt: "Laptop showing a campaign report",
  },
  about: {
    src: unsplash("1508514177221-188b1cf16e9d"),
    alt: "Line of solar panels under a wide blue sky",
  },
  "book-a-call": {
    src: unsplash("1556761175-b413da4baf72"),
    alt: "Team talking around a desk in a bright office",
  },
  contact: {
    src: unsplash("1497440001374-f26997328c1b"),
    alt: "Solar panels on grass seen from above",
  },
  team: {
    src: unsplash("1522071820081-009f0129c71c"),
    alt: "Team working together on laptops around a table",
  },
  standards: {
    src: unsplash("1621905251189-08b45d6a269e"),
    alt: "Electrician in a hard hat and gloves working on a connection box",
  },
} as const;

/** Segment photos, shared by the home page and Who We Help */
export const WHO_WE_HELP_SEGMENT_IMAGES = {
  dealers: {
    src: unsplash("1509391366360-2e959784a276", 1000),
    alt: "Row of solar panels under a cloudy sky",
  },
  epc: {
    src: unsplash("1497435334941-8c899ee9e8e9", 1000),
    alt: "Large solar site seen from the air",
  },
  installers: {
    src: unsplash("1559302504-64aae6ca6b6d", 1000),
    alt: "Two installers in work gloves connecting a solar panel",
  },
  commercial: {
    src: unsplash("1613665813446-82a78c468a1d", 1000),
    alt: "Solar panels across an industrial roof at sunset",
  },
} as const;
