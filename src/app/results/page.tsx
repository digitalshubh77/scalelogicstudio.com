import { Container } from "@/components/ui/Container";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero, PageFinalCTA } from "@/components/pages/PageHero";
import { PAGE_HERO_IMAGES } from "@/lib/page-hero-images";
import { MetricCardsGrid } from "@/components/pages/PageBlocks";
import { ResultsCallout } from "@/components/sections/ResultsCallout";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata.results;

export default function ResultsPage() {
  return (
    <>
      <PageHero
        eyebrow="Results"
        title={
          <>
            We Measure the <span className="text-signal">Growth</span> That Matters
          </>
        }
        subtitle="Not impressions. Not 'leads generated.' The number that predicts installs  -  cost per booked site visit."
        image={PAGE_HERO_IMAGES.results}
      />

      <section className="section-white section-padding">
        <Container className="max-w-3xl">
          <Reveal>
            <ResultsCallout />
          </Reveal>
        </Container>
      </section>

      <section className="section-muted section-padding">
        <Container>
          <Reveal>
            <SectionHead
              eyebrow="What we report"
              title="The Only Metrics That Matter"
              description="This is what you'll see on your dashboard  -  live."
            />
          </Reveal>
          <MetricCardsGrid
            items={[
              { title: "Cost Per Booked Visit", description: "What it costs to put a real homeowner on your calendar." },
              { title: "Visits Booked", description: "How many qualified site visits you get each month." },
              { title: "Show-Up Rate", description: "How many of those visits actually happen." },
              { title: "Cost Per Install", description: "The only number your bank account feels." },
            ]}
          />
        </Container>
      </section>

      <PageFinalCTA
        title="Want to Know Your Likely Cost Per Booked Visit?"
        description="Book a free call. We'll estimate it for your market  -  using your real situation, not someone else's case study."
      />
    </>
  );
}
