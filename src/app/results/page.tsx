import { Container } from "@/components/ui/Container";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero, PageFinalCTA } from "@/components/pages/PageHero";
import { PAGE_HERO_IMAGES } from "@/lib/page-hero-images";
import { FeatureColumns } from "@/components/pages/PageBlocks";
import { ResultsCallout } from "@/components/sections/ResultsCallout";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata.results;

export default function ResultsPage() {
  return (
    <>
      <PageHero
        title={
          <>
            We measure the <span className="text-accent">growth</span> that matters
          </>
        }
        subtitle="Not impressions. Not 'leads generated.' The number that predicts installs – cost per booked site visit."
        image={PAGE_HERO_IMAGES.results}
      />

      <section className="section-white section-padding">
        <Container width="max-w-[920px]">
          <Reveal>
            <ResultsCallout />
          </Reveal>
        </Container>
      </section>

      <section className="section-muted section-padding">
        <Container>
          <Reveal>
            <SectionHead
              title="The only metrics that matter"
              description="This is what you'll see on your dashboard – live."
            />
          </Reveal>
          <FeatureColumns
            items={[
              { title: "Cost per booked visit", description: "What it costs to put a real homeowner on your calendar." },
              { title: "Visits booked", description: "How many qualified site visits you get each month." },
              { title: "Show-up rate", description: "How many of those visits actually happen." },
              { title: "Cost per install", description: "The only number your bank account feels." },
            ]}
          />
        </Container>
      </section>

      <PageFinalCTA
        title="Want to know your likely cost per booked visit?"
        description="Book a free call. We'll estimate it for your market – using your real situation, not someone else's case study."
      />
    </>
  );
}
