import { Fragment } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { EMAIL, PHONE, PHONE_TEL, BRAND_NAME, WHATSAPP_URL } from "@/lib/constants";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { BookCallLink } from "@/components/ui/Button";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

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

const contacts = [
  { label: "Call us", value: PHONE, href: PHONE_TEL, Icon: PhoneIcon },
  { label: "WhatsApp", value: "Chat with us", href: WHATSAPP_URL, Icon: WhatsAppIcon, external: true },
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, Icon: MailIcon, wide: true },
];

const linkClass = "inline-block py-2 text-white/75 transition-colors hover:text-white lg:py-1.5";

export function Footer() {
  return (
    <footer className="section-dark relative overflow-hidden">
      {/* The slant of the logo's "A", continued from the call-to-action above */}
      <div className="absolute inset-y-0 -right-16 w-56 -skew-x-[12deg] bg-ink-2 md:hidden" aria-hidden />

      <Container className="relative grid gap-x-12 gap-y-10 pb-12 pt-14 md:grid-cols-2 lg:grid-cols-[1.15fr_1.35fr_1.1fr] lg:gap-x-16 lg:py-20">
        <div>
          <Link href="/" className="inline-block">
            <BrandLogo light className="w-[168px]" />
          </Link>
          <p className="mt-6 max-w-[19rem] font-display text-[1.375rem] font-semibold leading-snug text-white">
            Meta ads that bring bookings, orders and visits.
          </p>
          <p className="mt-4 flex items-center gap-2">
            <PinIcon className="h-5 w-5 flex-none text-accent-light" /> Sangli, Maharashtra
          </p>
        </div>

        <ul className="grid grid-cols-2 content-start gap-3" aria-label="Contact us">
          {contacts.map(({ label, value, href, Icon, external, wide }) => (
            <li key={label} className={cn(wide && "col-span-2")}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={cn(
                  "group flex h-full gap-4 rounded-xl border border-white/15 bg-ink p-4 transition-colors hover:border-accent-light",
                  wide ? "items-center" : "flex-col",
                )}
              >
                <span className="ml-1 grid h-10 w-10 flex-none -skew-x-[12deg] place-items-center bg-accent text-white">
                  <Icon className="h-5 w-5 skew-x-[12deg]" />
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-white">{label}</span>
                  <span className="mt-0.5 block text-sm text-white/75 [overflow-wrap:anywhere]">
                    {value.split("@").map((part, i) => (
                      <Fragment key={part}>
                        {i > 0 && <><wbr />@</>}
                        {part}
                      </Fragment>
                    ))}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-3 border-t border-white/15 pt-9 md:col-span-2 lg:col-span-1 lg:gap-x-8 lg:border-0 lg:pt-0"
        >
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="text-lg font-bold tracking-normal">{col.title}</h2>
              <ul className="mt-2">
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
        </nav>
      </Container>

      {/* Right padding keeps this row clear of the floating WhatsApp button */}
      <Container className="relative">
        <div className="flex flex-col gap-y-1 border-t border-white/15 pb-6 pr-16 pt-4 text-sm md:flex-row-reverse md:items-center md:justify-between md:pr-20">
          <p className="flex flex-wrap gap-x-6">
            <Link href="/privacy" className={linkClass}>
              Privacy Policy
            </Link>
            <Link href="/terms" className={linkClass}>
              Terms &amp; Conditions
            </Link>
          </p>
          <p>
            © {new Date().getFullYear()} {BRAND_NAME}.{" "}
            <span className="inline-block">All rights reserved.</span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
