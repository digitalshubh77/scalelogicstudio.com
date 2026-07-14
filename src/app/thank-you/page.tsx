import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WHATSAPP_URL, PHONE, PHONE_TEL, EMAIL } from "@/lib/constants";
import { ThankYouTracker } from "@/components/tracking/ThankYouTracker";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata.thankYou;

export default function ThankYouPage() {
  return (
    <section className="section-white section-padding pt-16 md:pt-24">
      <ThankYouTracker />
      <Container className="mx-auto max-w-[680px] text-center">
        <Reveal>
          <div className="mx-auto mb-6 grid h-[74px] w-[74px] place-items-center rounded-full bg-signal/12 text-[34px] font-bold text-signal">
            ✓
          </div>
          <h1 className="font-display text-[clamp(1.75rem,4vw,2.75rem)] font-extrabold tracking-tight text-ink">
            Got it  -  we&apos;re already on it.
          </h1>
          <p className="mx-auto mt-4 max-w-[560px] text-lg text-muted">
            Thanks for reaching out. We&apos;ll send you a message on WhatsApp shortly to confirm your area is open and find a time that suits you.
          </p>
          <p className="mx-auto mt-2 max-w-[520px] text-[15px] text-muted">
            No long waits, no auto-reply black hole  -  a real reply is on its way. That&apos;s the same speed we&apos;ll bring to your leads.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={WHATSAPP_URL} size="lg">
              Message Us on WhatsApp
            </Button>
            <Link
              href="/how-it-works"
              className="inline-flex items-center justify-center rounded-xl border border-line px-5 py-3 text-sm font-semibold text-ink transition hover:border-accent/40 hover:text-accent-deep"
            >
              See How It Works →
            </Link>
          </div>
          <p className="mt-6 text-sm text-muted">
            Didn&apos;t hear from us? Call{" "}
            <a href={PHONE_TEL} className="font-semibold text-accent-deep hover:text-accent">
              {PHONE}
            </a>{" "}
            or email{" "}
            <a href={`mailto:${EMAIL}`} className="font-semibold text-accent-deep hover:text-accent">
              {EMAIL}
            </a>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
