import { HERO_IMAGE } from "@/lib/page-hero-images";

const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=80`;

export type Industry = {
  name: string;
  /** Finishes the hero line "Meta ads that bring you …". Keep it under ~18 characters. */
  outcome: string;
  description: string;
  image: { src: string; alt: string };
  /** object-position for the hero panel, when the subject is off-centre */
  focus?: string;
};

/** Drives the hero panels and the industries list on the home page. */
export const INDUSTRIES: Industry[] = [
  {
    name: "Solar",
    outcome: "solar site visits",
    description: "Homeowners and businesses booked for a site survey, for dealers, EPC teams and installers.",
    image: HERO_IMAGE,
    focus: "0% 50%",
  },
  {
    name: "Real estate",
    outcome: "property visits",
    description: "Buyers filtered by budget and location, then booked to see the project in person.",
    image: { src: photo("1600585154340-be6161a56a0c"), alt: "Modern two-storey house lit up at dusk" },
  },
  {
    name: "E-commerce",
    outcome: "online orders",
    description: "Product ads and retargeting measured on orders and revenue, not on clicks.",
    image: {
      src: photo("1556740738-b6a63e27c4df"),
      alt: "Customer paying at a store counter with a tablet checkout",
    },
  },
  {
    name: "Travel",
    outcome: "trip bookings",
    description: "Travellers with dates and a budget in mind, sent straight to your team on WhatsApp.",
    image: { src: photo("1476514525535-07fb3b4ae5f1"), alt: "Wooden boat on a mountain lake" },
  },
  {
    name: "Education",
    outcome: "new admissions",
    description: "Students and parents booked for counselling calls and campus visits.",
    image: { src: photo("1523240795612-9a054b0db644"), alt: "Students laughing around a laptop in a library" },
  },
  {
    name: "Healthcare",
    outcome: "clinic bookings",
    description: "Local patients booked into real appointment slots at your clinic.",
    image: { src: photo("1629909613654-28e377c37b09"), alt: "Bright, modern dental clinic room" },
  },
];
