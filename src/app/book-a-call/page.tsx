import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero, PageFinalCTA } from "@/components/pages/PageHero";
import { PAGE_HERO_IMAGES } from "@/lib/page-hero-images";
import { NumberList } from "@/components/pages/PageBlocks";
import { Checklist } from "@/components/ui/Checklist";
import { BookingForm } from "@/components/sections/BookingForm";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata.bookACall;

export default function BookACallPage() {
  return (
    <>
      <PageHero
        title={
          <>
            We&apos;ll tell you straight if we can help, <span className="text-accent">or if we can&apos;t</span>
          </>
        }
        subtitle="We take one solar business per area, and only those we're confident we can get results for. This free 30-minute call is how we both find out if that's you. No deck. No hard sell."
        showButtons={false}
        image={PAGE_HERO_IMAGES["book-a-call"]}
      />

      <section className="section-white section-padding">
        <Container className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="mb-6 text-3xl font-bold">
              What happens on the call
            </h2>
            <NumberList
              items={[
                { title: "We diagnose", description: "Where your funnel leaks – usually optimisation and follow-up." },
                { title: "We estimate", description: "A realistic cost per booked visit for your market." },
                { title: "We're honest about fit", description: "If it suits you, we'll outline how it would run. If not, we'll say so." },
                { title: "You decide later", description: "No same-call pressure. You leave with a plan either way." },
              ]}
            />
            <div className="mt-12">
              <h3 className="mb-4 text-xl font-bold">Please don&apos;t book if…</h3>
              <Checklist negative
                items={[
                  { title: "You want the cheapest leads" },
                  { title: "You can't follow up fast" },
                  { title: "You expect overnight results" },
                ]}
              />
            </div>
          </Reveal>
          <Reveal>
            <div className="rounded-xl border border-line bg-white p-6 shadow-[var(--shadow-panel)] md:p-8">
              <BookingForm />
            </div>
          </Reveal>
        </Container>
      </section>

      <PageFinalCTA
        title="One solar business per area. Is yours still open?"
        description="Message us on WhatsApp and we'll tell you in minutes."
      />
    </>
  );
}
