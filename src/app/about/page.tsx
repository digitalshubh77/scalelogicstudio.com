import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHead } from "@/components/ui/SectionHead";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealStagger, RevealItem } from "@/components/ui/Reveal";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { PageHero, PageFinalCTA } from "@/components/pages/PageHero";
import { PAGE_HERO_IMAGES } from "@/lib/page-hero-images";
import { CompareChecklist, NumberList, ResultsHighlightCard } from "@/components/pages/PageBlocks";
import { AboutStandardsVisual } from "@/components/about/AboutStandardsVisual";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata.about;

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            Most Agencies Blame the Channel. <span className="text-accent">We Fixed the Logic.</span>
          </>
        }
        subtitle="This isn't a page about us. It's about why your leads keep ghosting  -  and why someone decided to stop blaming Facebook and fix the real problem."
        image={PAGE_HERO_IMAGES.about}
        imagePriority
      />

      <section className="section-white section-padding">
        <Container className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHead
              eyebrow="Why we exist"
              title="The Whole Industry Agreed Facebook Leads Were Junk. We Refused To."
              description="Agencies optimised solar ads for the cheapest form fill, got flooded with people who'd never show up, and concluded Facebook doesn't work for solar. Then they walked away  -  and left an industry believing a lie. The truth was simple and fixable: the leads weren't bad, the instruction was. We built a company around that one correction."
            />
          </Reveal>
          <CompareChecklist
            items={[
              { title: "Solar only", description: "We already know your customer." },
              { title: "You own everything", description: "Account, pixel and data stay yours." },
              { title: "One business per area", description: "We turn away your competitors." },
              { title: "Honest advice", description: "We tell you if we're not a fit." },
            ]}
          />
        </Container>
      </section>

      <section className="section-muted section-padding">
        <Container>
          <Reveal>
            <SectionHead eyebrow="What we believe" title="Logic That Scales Isn't a Tagline. It's How We Think." />
          </Reveal>
          <RevealStagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Systems, not luck", description: "If it can't be engineered and repeated, it isn't a strategy." },
              { title: "Measure what pays", description: "Cost per booked visit  -  not impressions or reach." },
              { title: "Speed is quality", description: "A great lead contacted too late is a wasted lead." },
              { title: "Honesty over hype", description: "We'll tell you when something won't work." },
            ].map((item) => (
              <RevealItem key={item.title}>
                <FeatureCard title={item.title} description={item.description} tilt />
              </RevealItem>
            ))}
          </RevealStagger>
        </Container>
      </section>

      <section className="section-white section-padding">
        <Container>
          <Reveal>
            <SectionHead eyebrow="Our standards" title="The Standards We Hold  -  Even When It Costs Us" />
          </Reveal>
          <div className="mt-8 grid items-start gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-16">
            <NumberList
              items={[
                { title: "We never sell a shared or recycled lead.", description: "Your leads are generated only for you." },
                { title: "We work with one solar business per area.", description: "Your competitor can't hire us locally." },
                { title: "You own your ad account, pixel and data.", description: "From day one  -  so nothing holds you hostage." },
                { title: "We report cost per booked visit, openly.", description: "No vanity charts, no theatre." },
                { title: "We'll tell you no.", description: "If your budget's too low or your area's taken, we'll say so." },
              ]}
            />
            <AboutStandardsVisual />
          </div>
        </Container>
      </section>

      <section className="section-muted section-padding">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHead eyebrow="The founder" title="Why Shubham Built Scale Logic Studio" />
            <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
              <p>
                I&apos;m Shubham Patil, and I run Scale Logic Studio from Sangli, Maharashtra.
              </p>
              <p>
                For 5+ years I&apos;ve run Meta ad campaigns. In that time, one thing kept repeating: solar businesses
                were paying good money for &quot;leads&quot; — long lists of names that never picked up the phone. The ads
                weren&apos;t the problem. The setup and the follow-up were.
              </p>
              <p>
                So I stopped chasing cheap leads and built a system around the only thing that actually pays: a real
                homeowner, booked for a site visit. That&apos;s why Scale Logic Studio is solar-only.
              </p>
              <p>
                I work with one business per area. I hand you full ownership of your ad account, pixel and data from day
                one. And if I&apos;m not the right fit for you, I&apos;ll say so — no jargon, no fake dashboards.
              </p>
            </div>
          </Reveal>
          <ResultsHighlightCard
            pill="Solar only"
            title="A Specialist, Not a Generalist"
            description="We don't run a single non-solar account. That focus is why our ads, qualification, and reporting are built for your funnel  -  not adapted from someone else's."
            ctaLabel="Book a Free Call"
          />
        </Container>
      </section>

      <section className="section-white section-padding">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <SectionHead
              eyebrow="Talk to us"
              title="Questions About Who We Are?"
              description="We're happy to explain how we work, why we're solar-only, and whether your area is still open. No pitch deck required."
            />
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">Contact Us →</Button>
              <Button href="/book-a-call" variant="ghost">
                Book a Free Call
              </Button>
            </div>
          </Reveal>
          <Reveal>
            <div className="rounded-3xl border border-line bg-surface p-7">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted">Quick links</p>
              <ul className="mt-4 space-y-3">
                {[
                  { href: "/how-it-works", label: "How the Site-Survey Engine works" },
                  { href: "/results", label: "What results we measure" },
                  { href: "/pricing", label: "How pricing is structured" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="font-display font-semibold text-ink hover:text-accent-deep">
                      {link.label} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      <PageFinalCTA
        title="If This Sounds Like How You'd Want Your Leads Handled  -  Let's Talk"
        description="Book a free call. We'll tell you if your area's open and if we're a fit  -  honestly."
      />
    </>
  );
}
