"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { EMAIL, PHONE, PHONE_TEL, BRAND_NAME } from "@/lib/constants";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { BookCallLink } from "@/components/ui/Button";

const footerLinks = {
  explore: [
    { href: "/", label: "Home" },
    { href: "/how-it-works", label: "How It Works" },
    { href: "/results", label: "Results" },
    { href: "/who-we-help", label: "Who We Help" },
    { href: "/pricing", label: "Pricing" },
  ],
  company: [
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
    { href: "/book-a-call", label: "Book a Call" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms & Conditions" },
  ],
};

export function Footer() {
  return (
    <footer className="footer-shell footer-mesh relative">
      <div className="footer-links-zone">
        <Container className="footer-links-grid grid gap-10 py-10 md:grid-cols-4 md:py-12">
          <div className="footer-links-col">
            <Link href="/" className="footer-brand-link mb-4 flex items-center gap-2.5">
              <BrandLogo size={36} className="shrink-0" />
              <span className="footer-brand-name">{BRAND_NAME}</span>
            </Link>
            <p className="footer-tagline mx-auto max-w-xs md:mx-0">
              Meta ads for solar businesses. Logic That Scales.
            </p>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-col-title footer-col-title--accent">Explore</h4>
            <ul className="footer-link-list flex flex-col gap-2.5">
              {footerLinks.explore.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="footer-link">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-col-title footer-col-title--signal">Company</h4>
            <ul className="footer-link-list flex flex-col gap-2.5">
              {footerLinks.company.map((l) => (
                <li key={l.href}>
                  {l.href === "/book-a-call" ? (
                    <BookCallLink className="footer-link">{l.label}</BookCallLink>
                  ) : (
                    <a href={l.href} className="footer-link">
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-col-title footer-col-title--muted">Contact</h4>
            <ul className="footer-contact-item footer-link-list flex flex-col gap-2.5">
              <li>
                <a href={PHONE_TEL} className="transition-colors hover:text-accent">
                  {PHONE}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="break-all transition-colors hover:text-accent">
                  {EMAIL}
                </a>
              </li>
              <li className="footer-contact-muted">Sangli, Maharashtra</li>
            </ul>
          </div>
        </Container>

        <Container>
          <div className="footer-bottom-bar flex flex-col items-center justify-between gap-2 py-5 md:flex-row">
            <span>© {new Date().getFullYear()} {BRAND_NAME}</span>
            <span className="flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-signal/60" />
              Built for solar · One per area
            </span>
          </div>
        </Container>
      </div>
    </footer>
  );
}
