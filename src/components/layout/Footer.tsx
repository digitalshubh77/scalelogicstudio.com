"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { EMAIL, PHONE, PHONE_TEL, BRAND_NAME, TRUST_ITEMS, WHATSAPP_URL } from "@/lib/constants";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { BookCallLink } from "@/components/ui/Button";
import { FooterVideoBackground } from "@/components/layout/FooterVideoBackground";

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

function FooterLinkItem({
  href,
  label,
  bookCall = false,
}: {
  href: string;
  label: string;
  bookCall?: boolean;
}) {
  const inner = (
    <>
      <span>{label}</span>
      <span className="footer-link-arrow" aria-hidden>→</span>
    </>
  );

  if (bookCall) {
    return <BookCallLink className="footer-link">{inner}</BookCallLink>;
  }

  return (
    <Link href={href} className="footer-link">
      {inner}
    </Link>
  );
}

export function Footer() {
  return (
    <footer className="footer-shell footer-mesh relative overflow-hidden">
      <div className="footer-grid pointer-events-none absolute inset-0 z-[1]" aria-hidden />

      {/* CTA band with video */}
      <div className="footer-video-zone relative z-[2] py-12 md:py-16">
        <FooterVideoBackground />
        <Container className="relative z-[2]">
          <div className="footer-glass-card mx-auto max-w-2xl">
            <span className="footer-badge">Free strategy call</span>
            <h3 className="font-display text-[clamp(1.35rem,3vw,1.75rem)] font-extrabold leading-tight text-white">
              Ready to turn Meta ads into{" "}
              <span className="footer-accent-text">booked site visits</span>?
            </h3>
            <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-white/70">
              One business per area. You own everything. Real numbers on the call — not marketing claims.
            </p>
            <BookCallLink className="footer-cta-btn">
              Book a Free Call →
            </BookCallLink>
          </div>
        </Container>
      </div>

      {/* Links */}
      <div className="footer-links-zone relative z-[2]">
        <Container className="footer-links-grid grid gap-10 py-12 md:grid-cols-2 md:py-14 lg:grid-cols-4 lg:gap-8">
          <div className="footer-links-col lg:col-span-1">
            <Link href="/" className="footer-brand-link mb-5 flex items-center gap-3">
              <BrandLogo size={40} className="shrink-0 shadow-[0_0_20px_rgba(245,166,35,0.35)]" />
              <div className="text-left">
                <span className="footer-brand-name block">{BRAND_NAME}</span>
                <span className="mt-0.5 block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white/40">
                  Solar Meta Ads
                </span>
              </div>
            </Link>
            <p className="footer-tagline mx-auto max-w-xs md:mx-0">
              Meta ads for solar businesses. Logic That Scales.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {TRUST_ITEMS.map((item) => (
                <span key={item} className="footer-trust-pill">
                  <span className="footer-trust-pill-dot" aria-hidden />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-col-title footer-col-title--accent">Explore</h4>
            <ul className="footer-link-list flex flex-col gap-1">
              {footerLinks.explore.map((l) => (
                <li key={l.href}>
                  <FooterLinkItem href={l.href} label={l.label} />
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-col-title footer-col-title--signal">Company</h4>
            <ul className="footer-link-list flex flex-col gap-1">
              {footerLinks.company.map((l) => (
                <li key={l.href}>
                  <FooterLinkItem
                    href={l.href}
                    label={l.label}
                    bookCall={l.href === "/book-a-call"}
                  />
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-col-title footer-col-title--muted">Contact</h4>
            <ul className="footer-contact-list flex flex-col gap-3">
              <li>
                <a href={PHONE_TEL} className="footer-contact-card group">
                  <span className="footer-contact-icon" aria-hidden>
                    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" className="h-4 w-4 stroke-current">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </span>
                  <span>
                    <span className="footer-contact-label">Phone</span>
                    <span className="footer-contact-value">{PHONE}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="footer-contact-card group">
                  <span className="footer-contact-icon" aria-hidden>
                    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" className="h-4 w-4 stroke-current">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <path d="M22 6l-10 7L2 6" />
                    </svg>
                  </span>
                  <span>
                    <span className="footer-contact-label">Email</span>
                    <span className="footer-contact-value break-all">{EMAIL}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-contact-card footer-contact-card--whatsapp group"
                >
                  <span className="footer-contact-icon footer-contact-icon--whatsapp" aria-hidden>
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.884 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </span>
                  <span>
                    <span className="footer-contact-label">WhatsApp</span>
                    <span className="footer-contact-value">Message us directly</span>
                  </span>
                </a>
              </li>
              <li className="footer-contact-muted pl-1 pt-1 text-sm">
                📍 Sangli, Maharashtra
              </li>
            </ul>
          </div>
        </Container>

        <Container>
          <div className="footer-bottom-bar flex flex-col items-center justify-between gap-3 py-6 md:flex-row">
            <span>© {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.</span>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              <Link href="/privacy" className="footer-bottom-link">Privacy</Link>
              <Link href="/terms" className="footer-bottom-link">Terms</Link>
              <span className="flex items-center gap-2 text-white/45">
                <span className="inline-block h-1.5 w-1.5 animate-pulse-dot rounded-full bg-signal" />
                Built for solar · One per area
              </span>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
