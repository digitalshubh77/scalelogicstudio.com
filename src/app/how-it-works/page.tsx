import { Container } from "@/components/ui/Container";
import { SectionHead } from "@/components/ui/SectionHead";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { DashboardPanel } from "@/components/ui/DashboardPanel";
import { PageHero, PageFinalCTA } from "@/components/pages/PageHero";
import { HowItWorksHeroAside } from "@/components/pages/HowItWorksHeroAside";
import {
  HowItWorksCompare,
  HowItWorksDeliverables,
  HowItWorksPhaseLine,
  HowItWorksSteps,
} from "@/components/how-it-works/HowItWorksSections";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata.howItWorks;

const steps = [
  {
    num: "01",
    title: "Reach the right people, before they search",
    whatWeDo:
      "We put your ads in front of homeowners and businesses in your area who fit your ideal customer – using Meta's targeting, not a shared lead list everyone else is buying.",
    whyItMatters:
      "Most buyers haven't started searching on Google yet. Reaching them first means you're not fighting five other dealers for the same tired lead.",
  },
  {
    num: "02",
    title: "Filter out time-wasters before they reach you",
    whatWeDo:
      "Simple qualifying questions on the ad and landing page screen out renters, very low bills, and \"just looking\" inquiries – so only real prospects get through.",
    whyItMatters:
      "Your sales team stops wasting hours on people who were never going to buy. Fewer, better leads beat a flood of junk every time.",
  },
  {
    num: "03",
    title: "Optimize: train Meta to find people who book",
    whatWeDo:
      "We feed the booked-visit event back to Meta (Pixel + Conversions API), so the algorithm learns who actually books – not who just fills a form.",
    whyItMatters:
      "The longer it runs, the smarter and cheaper it gets. Your cost per booked visit drops over time instead of drifting up.",
  },
  {
    num: "04",
    title: "Respond fast: reach every lead within minutes",
    whatWeDo:
      "Every qualified lead gets an automatic WhatsApp and a prompt call while they're still interested – not the next morning.",
    whyItMatters:
      "Speed is quality. A great lead contacted late is a wasted lead. Fast follow-up is what turns interest into a booked visit.",
  },
];

const included = [
  { title: "Solar ad creative", description: "Ads built for solar buyers – savings, payback, and offers that get real attention." },
  { title: "Qualifying landing pages", description: "Simple pages that filter out time-wasters before they reach you." },
  { title: "Smart tracking", description: "Pixel + Conversions API set to optimise for booked visits, not form fills." },
  { title: "Fast follow-up", description: "Automatic WhatsApp and call within minutes of a new lead." },
  { title: "Booking calendar", description: "Leads arrive booked and organised – not as a messy list." },
  { title: "Clear dashboard", description: "See your cost per booked visit and show-up rate, live." },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        title={
          <>
            The <span className="text-accent"><span className="whitespace-nowrap">Site-Survey</span> Engine™</span>
          </>
        }
        subtitle="Most agencies just run ads. We run a simple system that turns Meta ads into booked site visits – and removes every reason your leads used to disappear."
        showButtons={false}
        trustItems={[
          "You own the account, pixel and data",
          "One business per area",
          "Measured by cost per booked visit",
        ]}
        aside={<HowItWorksHeroAside />}
      />

      <section className="section-white section-padding">
        <Container className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <SectionHead
              title="Your Meta ads didn't fail because Meta is bad"
              description="They failed for fixable reasons: wrong optimisation, no filtering, and follow-up that came hours too late."
              className="mb-5"
            />
            <p className="text-lg leading-relaxed text-text">
              Meta finds more of whatever you ask it to find. Ask for form fills, and you get form-fillers. Ask for booked site visits, and you get buyers.
            </p>
          </Reveal>
          <Reveal>
            <HowItWorksCompare />
          </Reveal>
        </Container>
      </section>

      <section className="section-muted section-padding">
        <Container>
          <Reveal>
            <SectionHead
              title="How the Engine works"
              description="Each step removes one reason your leads used to ghost – and each one is something you keep."
            />
          </Reveal>
          <HowItWorksSteps steps={steps} />
        </Container>
      </section>

      <section className="section-dark section-padding">
        <Container className="relative z-[1]">
          <Reveal>
            <SectionHead
              title="A complete lead system, not just a campaign"
              description="Everything that runs your Engine. And all of it stays in your name."
            />
          </Reveal>
          <HowItWorksDeliverables items={included} />
        </Container>
      </section>

      <section className="section-white section-padding">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <SectionHead
              title="You own everything. From day one."
              description="Your ad account, pixel, leads, and creative stay in your name. We work with partner access. If we ever part ways, you keep the entire system."
              className="mb-5"
            />
            <p className="text-lg leading-relaxed text-text">
              Most agencies keep your data so you can&apos;t leave. We hand you the keys, because we&apos;d rather earn next month than trap you in this one.
            </p>
            <Button href="/book-a-call" className="mt-6">
              Book a free call
            </Button>
          </Reveal>
          <DashboardPanel
            title="Results dashboard"
            rows={[
              { icon: "₹", label: "Cost per booked visit", desc: "The number that leads to installs" },
              { icon: "↑", label: "Visits booked", desc: "Tracked every month" },
              { icon: "%", label: "Show-up rate", desc: "How many actually turn up" },
            ]}
            metricLabel="No likes. No reach. No theatre."
            metricValue="Just installs"
          />
        </Container>
      </section>

      <section className="section-muted section-padding">
        <Container>
          <Reveal>
            <SectionHead
              title="Honest about the ramp"
              description="This is a system that gets better with time – not an overnight flood."
            />
          </Reveal>
          <HowItWorksPhaseLine
            items={[
              { phase: "Week 1", title: "Setup", description: "We build your ads, landing pages, tracking, and fast-follow-up – all in your own account." },
              { phase: "Weeks 2–4", title: "Ramp", description: "The first booked visits come in. Meta starts learning who books, and we tune the targeting." },
              { phase: "Ongoing", title: "Compound", description: "As the data grows, your cost per booked visit trends down and volume becomes predictable." },
            ]}
          />
        </Container>
      </section>

      <PageFinalCTA
        title="See how the Engine would run for you"
        description="Book a free call. We'll show you where your funnel leaks and estimate your likely cost per booked visit – honestly."
      />
    </>
  );
}
