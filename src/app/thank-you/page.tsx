import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { WHATSAPP_URL, PHONE, PHONE_TEL, EMAIL } from "@/lib/constants";
import { ThankYouTracker } from "@/components/tracking/ThankYouTracker";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata.thankYou;

export default function ThankYouPage() {
  return (
    <section className="section-white section-padding">
      <ThankYouTracker />
      <Container width="max-w-[720px]" className="text-center">
        <Reveal>
          <div className="mx-auto mb-7 grid h-16 w-16 place-items-center rounded-full bg-accent text-white">
            <CheckIcon className="h-8 w-8" />
          </div>
          <h1 className="text-[clamp(2rem,4vw,3rem)] font-extrabold">
            Got it. We&apos;re already on it.
          </h1>
          <p className="mx-auto mt-4 max-w-[560px] text-lg text-muted">
            Thanks for reaching out. We&apos;ll send you a message on WhatsApp shortly to confirm your area is open and find a time that suits you.
          </p>
          <p className="mx-auto mt-3 max-w-[560px] text-muted">
            No long waits, no auto-reply black hole – a real reply is on its way. That&apos;s the same speed we&apos;ll bring to your leads.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={WHATSAPP_URL} size="lg">
              Message us on WhatsApp
            </Button>
            <Button href="/how-it-works" size="lg" variant="ghost">
              See how it works
            </Button>
          </div>
          <p className="mt-8 text-muted">
            Didn&apos;t hear from us? Call{" "}
            <a href={PHONE_TEL} className="font-semibold text-accent hover:text-accent-deep">
              {PHONE}
            </a>{" "}
            or email{" "}
            <a href={`mailto:${EMAIL}`} className="font-semibold text-accent hover:text-accent-deep">
              {EMAIL}
            </a>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
