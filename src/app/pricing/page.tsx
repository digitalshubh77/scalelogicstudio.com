import { Container } from "@/components/ui/Container";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal, RevealStagger, RevealItem } from "@/components/ui/Reveal";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { PageHero, PageFinalCTA } from "@/components/pages/PageHero";
import { PAGE_HERO_IMAGES } from "@/lib/page-hero-images";
import { CompareChecklist, NumberList, NegativePills } from "@/components/pages/PageBlocks";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata.pricing;

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={
          <>
            Honest Pricing. <span className="text-accent">No Race to the Bottom.</span>
          </>
        }
        subtitle="We don't sell leads by the kilo, so this isn't a price list. But we're fully transparent about how the investment works  -  and you'll get a real number for your market on the call."
        image={PAGE_HERO_IMAGES.pricing}
      />

      <section className="section-white section-padding">
        <Container className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHead
              eyebrow="Why not cheap"
              title="Cheap Leads Are the Most Expensive Thing You Can Buy"
              description="A lead that never answers isn't cheap. Add the sales hours chasing it, the wasted truck-rolls, and the install that never happened  -  and the cheap lead cost you more than a quality one would have. We compete on cost per booked visit, not cost per lead."
            />
          </Reveal>
          <CompareChecklist
            variant="numbered"
            items={[
              { title: "A monthly management fee", description: "Covers building and running your Engine." },
              { title: "A performance part", description: "Tied to booked visits  -  we're paid for outcomes, not activity." },
              { title: "Your ad spend (separate)", description: "Paid directly to Meta from your own account. No markup." },
            ]}
          />
        </Container>
      </section>

      <section className="section-muted section-padding">
        <Container>
          <Reveal>
            <SectionHead eyebrow="Why a mix" title="Why We Tie Our Pay to Your Booked Visits" />
          </Reveal>
          <RevealStagger className="grid gap-4 md:grid-cols-3">
            {[
              { title: "Not pure retainer", description: "An agency paid no matter what has no skin in the game." },
              { title: "Not pure per-lead", description: "Per-lead pricing rewards volume  -  which is how you get junk leads." },
              { title: "A fair mix", description: "The retainer covers real work; performance ties our win to yours." },
            ].map((item) => (
              <RevealItem key={item.title}>
                <FeatureCard title={item.title} description={item.description} tilt />
              </RevealItem>
            ))}
          </RevealStagger>
        </Container>
      </section>

      <section className="section-white section-padding">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHead eyebrow="Who it's for" title="You're a Fit If…" />
            <NumberList
              items={[
                { title: "You can close", description: "when the right person shows up." },
                { title: "You're investing in flow", description: "not hunting the cheapest lead." },
                { title: "You can follow up fast", description: "and handle more booked visits." },
              ]}
            />
          </Reveal>
          <Reveal>
            <SectionHead eyebrow="Who it's not for" title="We're Honestly Not For…" />
            <NegativePills
              items={[
                "Cheapest-lead shoppers",
                "Very low ad budgets",
                "No time to follow up",
                "Expecting overnight results",
                "Wanting generic marketing",
              ]}
            />
          </Reveal>
        </Container>
      </section>

      <section className="section-muted section-padding">
        <Container>
          <Reveal>
            <SectionHead center eyebrow="Our promises" title="We Carry the Risk You've Carried Alone" />
          </Reveal>
          <RevealStagger className="grid gap-4 md:grid-cols-3">
            {[
              { title: "Booked-visit guarantee", description: "An agreed number of booked visits, or we keep working free until you get there (when you meet your side)." },
              { title: "Ownership", description: "Every asset is yours from day one. Leave anytime and keep it all." },
              { title: "Exclusivity", description: "Never a shared lead. Never your competitor in your market." },
            ].map((item) => (
              <RevealItem key={item.title}>
                <FeatureCard title={item.title} description={item.description} tilt />
              </RevealItem>
            ))}
          </RevealStagger>
        </Container>
      </section>

      <PageFinalCTA
        title="Get a Real Number for Your Market"
        description="Book a free call. We'll look at your situation, walk the economics, and quote you straight. If it doesn't add up, we'll tell you."
      />
    </>
  );
}
