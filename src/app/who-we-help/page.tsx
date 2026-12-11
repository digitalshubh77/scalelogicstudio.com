import { Container } from "@/components/ui/Container";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero, PageFinalCTA } from "@/components/pages/PageHero";
import { WhoWeHelpSegments } from "@/components/who-we-help/WhoWeHelpSegments";
import { PAGE_HERO_IMAGES, WHO_WE_HELP_SEGMENT_IMAGES } from "@/lib/page-hero-images";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata.whoWeHelp;

const segments = [
  {
    id: "dealers",
    tag: "Solar dealers",
    title: "Stop renting leads your competitor also bought",
    description:
      "Buying from lead portals means paying for the same homeowner five other dealers are calling. We build you exclusive demand – leads that exist only for you, already booked for a site visit.",
    problem: "Shared, recycled lists. A race to call first. Price-shoppers loyal to no one.",
    help: "Exclusive, in-area homeowners. One dealer per market. Your own pixel that gets cheaper over time.",
    image: WHO_WE_HELP_SEGMENT_IMAGES.dealers,
  },
  {
    id: "epc",
    tag: "Solar EPC companies",
    title: "Give your sales team booked visits, not dead numbers",
    description:
      "Your growth is capped by how well your sales team converts – not by raw lead count. We deliver booked, qualified site visits straight into your pipeline.",
    problem: "Expensive reps wasting hours qualifying junk. No predictable pipeline to plan around.",
    help: "Pre-qualified visits booked into your CRM. Forecastable volume. A clean handoff for your team.",
    image: WHO_WE_HELP_SEGMENT_IMAGES.epc,
  },
  {
    id: "installers",
    tag: "Solar installers",
    title: "Keep your crews busy – with visits that show up",
    description:
      "For an installer, the enemy isn't lead cost – it's an empty schedule and a van driving to a no-show. We book visits that actually happen, clustered in your area.",
    problem: "No-shows waste truck-rolls. Idle crews lose money. Leads scattered across the map.",
    help: "Confirmed visits with reminders to cut no-shows. Route-dense booking. Volume matched to capacity.",
    image: WHO_WE_HELP_SEGMENT_IMAGES.installers,
  },
  {
    id: "commercial",
    tag: "Commercial solar (C&I)",
    title: "Reach the decision-maker. Not the tenant.",
    description:
      "In commercial solar, one qualified decision-maker beats a thousand homeowners. We reach business owners and facility decision-makers, and book site assessments worth your sales cycle.",
    problem: "Tenants and browsers clogging the pipeline. Long cycles wasted on people who can't sign off.",
    help: "Ads aimed at owners and facility managers. Qualification for authority, load and timeline.",
    image: WHO_WE_HELP_SEGMENT_IMAGES.commercial,
  },
];

export default function WhoWeHelpPage() {
  return (
    <>
      <PageHero
        title={
          <>
            Built for solar businesses that can <span className="text-accent">close</span>
          </>
        }
        subtitle="The Site-Survey Engine is one system – but it adapts to each kind of solar business. Find yours below."
        image={PAGE_HERO_IMAGES["who-we-help"]}
      />

      <section className="section-white section-padding">
        <Container>
          <Reveal>
            <SectionHead
              title="One Engine. Four ways solar businesses use it."
              description="Pick your business type below — each section shows the problem we solve and how the Engine runs for you."
            />
          </Reveal>
          <WhoWeHelpSegments segments={segments} />
        </Container>
      </section>

      <PageFinalCTA
        title="One solar business per area"
        description="If your area is open and you're a fit, we'll show you exactly how the Engine would run for your business."
      />
    </>
  );
}
