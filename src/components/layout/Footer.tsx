import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { EMAIL, PHONE, PHONE_TEL, BRAND_NAME, WHATSAPP_URL } from "@/lib/constants";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { BookCallLink } from "@/components/ui/Button";

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/how-it-works", label: "How It Works" },
      { href: "/results", label: "Results" },
      { href: "/who-we-help", label: "Who We Help" },
      { href: "/pricing", label: "Pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/contact#faq", label: "FAQs" },
    ],
  },
];

const linkClass = "inline-block py-1.5 text-white/75 transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="section-dark">
      <Container className="grid gap-x-8 gap-y-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.5fr]">
        <div>
          <Link href="/" className="inline-block">
            <BrandLogo light className="w-[150px]" />
          </Link>
          <p className="mt-5 max-w-[17rem] leading-relaxed">
            Meta ads that bring bookings, orders and visits. Logic that scales.
          </p>
          <p className="mt-3">Sangli, Maharashtra</p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h2 className="text-base font-bold tracking-normal">{col.title}</h2>
            <ul className="mt-3">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
              {col.title === "Company" && (
                <li>
                  <BookCallLink className={linkClass}>Book a call</BookCallLink>
                </li>
              )}
            </ul>
          </div>
        ))}

        <div>
          <h2 className="text-base font-bold tracking-normal">Talk to us</h2>
          <ul className="mt-3">
            <li>
              <a href={PHONE_TEL} className={linkClass}>
                {PHONE}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className={`${linkClass} break-all`}>
                {EMAIL}
              </a>
            </li>
            <li>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                WhatsApp us
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <Container>
        <div className="flex flex-col gap-x-6 gap-y-2 border-t border-white/15 py-6 text-sm sm:flex-row sm:items-center sm:justify-between md:pr-20">
          <span>
            © {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
          </span>
          <span className="flex gap-6">
            <Link href="/privacy" className={linkClass}>
              Privacy Policy
            </Link>
            <Link href="/terms" className={linkClass}>
              Terms &amp; Conditions
            </Link>
          </span>
        </div>
      </Container>
    </footer>
  );
}
