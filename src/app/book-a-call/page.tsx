import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero, PageFinalCTA } from "@/components/pages/PageHero";
import { PAGE_HERO_IMAGES } from "@/lib/page-hero-images";
import { NumberList, NegativePills } from "@/components/pages/PageBlocks";
import { BookingForm } from "@/components/sections/BookingForm";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata.bookACall;

export default function BookACallPage() {
  return (
    <>
      <PageHero
        eyebrow="Book a Free Call"
        title={
          <>
            We&apos;ll Tell You Straight If We Can Help  - {" "}
            <span className="text-accent">or If We Can&apos;t</span>
          </>
        }
        subtitle="We take one solar business per area, and only those we're confident we can get results for. This free 30-minute call is how we both find out if that's you. No deck. No hard sell."
        showButtons={false}
        image={PAGE_HERO_IMAGES["book-a-call"]}
      />

      <section className="section-white section-padding">
        <Container className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="font-display text-[clamp(1.35rem,2.6vw,1.875rem)] font-extrabold text-ink">
              What happens on the call
            </h2>
            <NumberList
              items={[
                { title: "We diagnose", description: "Where your funnel leaks  -  usually optimisation and follow-up." },
                { title: "We estimate", description: "A realistic cost per booked visit for your market." },
                { title: "We're honest about fit", description: "If it suits you, we'll outline how it would run. If not, we'll say so." },
                { title: "You decide later", description: "No same-call pressure. You leave with a plan either way." },
              ]}
            />
            <div className="mt-7">
              <h3 className="mb-3 font-display text-lg font-bold text-ink">Please don&apos;t book if…</h3>
              <NegativePills
                items={[
                  "You want the cheapest leads",
                  "You can't follow up fast",
                  "You expect overnight results",
                ]}
              />
            </div>
          </Reveal>
          <Reveal>
            <div className="rounded-3xl border border-line/70 bg-white p-6 shadow-[var(--shadow-card)] md:p-8">
              <BookingForm />
            </div>
          </Reveal>
        </Container>
      </section>

      <PageFinalCTA
        title="One Solar Business Per Area. Is Yours Still Open?"
        description="Message us on WhatsApp and we'll tell you in minutes."
      />
    </>
  );
}
