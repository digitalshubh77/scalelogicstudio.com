import { Container } from "@/components/ui/Container";
import { SectionHead } from "@/components/ui/SectionHead";
import { Checklist } from "@/components/ui/Checklist";
import { Button, BookCallLink } from "@/components/ui/Button";
import { Reveal, RevealStagger, RevealItem } from "@/components/ui/Reveal";
import { Hero } from "@/components/sections/Hero";
import { GrowthShowcase } from "@/components/sections/GrowthShowcase";
import { ResultsCallout } from "@/components/sections/ResultsCallout";
import { EnginePipeline } from "@/components/sections/EnginePipeline";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { ColorCard } from "@/components/home/ColorCard";
import { AboutVisual } from "@/components/home/AboutVisual";
import { HomeFAQVisual } from "@/components/home/HomeFAQVisual";
import { SectionMoreLink } from "@/components/ui/SectionMoreLink";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata.home;

/* ─── Icons ─── */
const trustIcons = {
  key: (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2">
      <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3" />
    </svg>
  ),
  pin: (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2">
      <path d="M12 21s-7-5.4-7-11a7 7 0 1 1 14 0c0 5.6-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  ),
  chart: (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2">
      <path d="M3 3v18h18" />
      <path d="M7 14l3-3 3 3 5-6" />
    </svg>
  ),
};

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <Hero
        eyebrow="Digital Marketing Solution"
        title={
          <>
            <span className="!text-white">Grow Your Business With </span>
            <span className="text-signal">Smart Meta Ads</span>
            <span className="!text-white"> & Quality Leads</span>
          </>
        }
        subtitle="We are a digital marketing studio focused on Meta Ads, lead generation, and booked appointments  -  built for solar dealers, EPC teams, installers, and commercial solar teams."
        showPanel
        trustItems={[
          "Data-driven campaigns",
          "Transparent ROI reporting",
          "Dedicated account manager",
        ]}
      />

      {/* ── TRUST BENTO ── */}
      <section className="section-white section-padding">
        <Container>
          <SectionHead
            center
            title="Why Solar Businesses Trust Us"
            description="Simple. Transparent. Built only for solar."
          />
          <RevealStagger className="grid gap-4 md:grid-cols-3">
            <RevealItem>
              <ColorCard accent="amber" title="You Own Everything" description="Your ad account, pixel and leads stay with you  -  always." icon={trustIcons.key} />
            </RevealItem>
            <RevealItem>
              <ColorCard accent="teal" title="One Business Per Area" description="We don't work with your competitor in your market." icon={trustIcons.pin} />
            </RevealItem>
            <RevealItem>
              <ColorCard accent="coral" title="Clear Reporting" description="We focus on booked site visits, not vanity metrics." icon={trustIcons.chart} />
            </RevealItem>
          </RevealStagger>
        </Container>
      </section>

      {/* ── PROBLEMS ── */}
      <section className="section-muted section-padding">
        <Container>
          <Reveal>
            <SectionHead
              eyebrow="Sound familiar?"
              title="You Don't Have a Lead Problem. You Have a Lead Quality Problem."
              description="Most solar businesses struggle with the same four things."
            />
          </Reveal>
          <RevealStagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Spend Up, Sales Flat", desc: "Ads run every month, but installations don't grow.", accent: "amber" as const },
              { title: "Leads Don't Answer", desc: "Many inquiries never pick up the phone.", accent: "coral" as const },
              { title: "Team Wastes Time", desc: "Low-quality leads consume your sales team's energy.", accent: "teal" as const },
              { title: "Agency Owns Your Data", desc: "When you leave, all the learning stays with them.", accent: "ink" as const },
            ].map((item) => (
              <RevealItem key={item.title}>
                <ColorCard title={item.title} description={item.desc} accent={item.accent} />
              </RevealItem>
            ))}
          </RevealStagger>
        </Container>
      </section>

      {/* ── HOW WE WORK SHOWCASE ── */}
      <GrowthShowcase />

      {/* ── ENGINE ── */}
      <section id="how-it-works" className="section-dark scroll-mt-24 relative overflow-hidden bg-ink section-padding">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
          <div className="absolute -left-40 top-1/3 h-80 w-80 rounded-full bg-accent/8 blur-3xl" />
          <div className="absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-signal/6 blur-3xl" />
        </div>
        <Container className="relative z-[1]">
          <Reveal>
            <SectionHead
              eyebrow="Our Process"
              title="The Site-Survey Engine™"
              description="A simple system designed to turn Meta Ads into booked site visits."
              lightEyebrow
              dark
            />
          </Reveal>
          <EnginePipeline />
          <Reveal>
            <p className="mt-10 flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-[15px] text-white/65 backdrop-blur-sm">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-signal/20 text-xs font-bold text-signal">✓</span>
              You own the ad account and data behind every step.
            </p>
            <SectionMoreLink href="/how-it-works" label="See full process →" variant="dark" />
          </Reveal>
        </Container>
      </section>

      {/* ── RESULTS ── */}
      <section id="results" className="scroll-mt-24 section-muted section-padding">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHead
              eyebrow="How we measure"
              title="Real Numbers — On Your Call, Not on This Site"
              description="We track booked site visits and cost per visit live. We share those numbers with you on a call, not as marketing claims here."
            />
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-signal/25 bg-signal/10 px-4 py-2 font-mono text-xs font-semibold text-signal">
              <span className="h-2 w-2 rounded-full bg-signal animate-pulse-dot" />
              A few areas still open
            </span>
            <SectionMoreLink href="/results" label="See how we measure results →" />
          </Reveal>
          <ResultsCallout />
        </Container>
      </section>

      {/* ── WHO WE HELP ── */}
      <section id="who-we-help" className="scroll-mt-24 section-white section-padding">
        <Container>
          <Reveal>
            <SectionHead
              eyebrow="Who we help"
              title="Built for Solar Businesses That Can Close"
              description="Pick your type  -  the system fits each one."
            />
          </Reveal>
          <RevealStagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Solar Dealers", desc: "Exclusive homeowners ready for a site visit  -  in your area only.", accent: "amber" as const },
              { title: "EPC Companies", desc: "Booked site visits, not dead phone numbers.", accent: "teal" as const },
              { title: "Solar Installers", desc: "Site visits that actually show up.", accent: "coral" as const },
              { title: "Commercial Solar", desc: "Real decision-makers  -  not browsers.", accent: "ink" as const },
            ].map((item) => (
              <RevealItem key={item.title}>
                <ColorCard title={item.title} description={item.desc} accent={item.accent} href="/who-we-help" showMore />
              </RevealItem>
            ))}
          </RevealStagger>
        </Container>
      </section>

      {/* ── ABOUT / WHY US ── */}
      <section id="about" className="scroll-mt-24 section-muted section-padding">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHead
              eyebrow="Why us"
              title="A Specialist Partner, Not a General Agency"
              description="We focus only on solar businesses and quality leads. No shared leads. No lock-in. Just honest reporting and results you can measure."
            />
            <Checklist
              className="mt-8"
              items={[
                { title: "Solar Only", description: "We already know your customer." },
                { title: "One Business Per Area", description: "Your competitor can't hire us locally." },
                { title: "You Own Everything", description: "Account, pixel and leads stay yours." },
                { title: "Fast Support", description: "Leads answered within minutes." },
                { title: "Transparent Reporting", description: "See your cost per booked visit, live." },
              ]}
            />
            <Button href="/about" className="mt-8">Learn About Us →</Button>
          </Reveal>
          <AboutVisual />
        </Container>
      </section>

      {/* ── PRICING TEASER ── */}
      <section id="pricing" className="scroll-mt-24 section-white section-padding">
        <Container>
          <Reveal>
            <SectionHead
              center
              eyebrow="Pricing"
              title="Honest Pricing. No Race to the Bottom."
              description="A monthly fee + performance tied to booked visits. Ad spend goes directly to Meta  -  no markup."
            />
          </Reveal>
          <RevealStagger className="mx-auto grid max-w-4xl gap-4 md:grid-cols-3">
            {[
              { num: "01", title: "Management Fee", desc: "Covers building and running your Engine.", color: "border-accent/30 bg-accent/8" },
              { num: "02", title: "Performance Part", desc: "Tied to booked visits  -  paid for outcomes.", color: "border-signal/30 bg-signal/8" },
              { num: "03", title: "Your Ad Spend", desc: "Paid directly to Meta. Fully transparent.", color: "border-ink/15 bg-ink/[0.04]" },
            ].map((item) => (
              <RevealItem key={item.num}>
                <div className={`rounded-3xl border p-7 text-center ${item.color}`}>
                  <div className="mx-auto mb-4 grid h-10 w-10 place-items-center rounded-xl bg-white font-mono text-sm font-bold text-ink shadow-sm">
                    {item.num}
                  </div>
                  <h3 className="mb-2 font-display text-lg font-bold text-ink">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{item.desc}</p>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
          <Reveal>
            <p className="mt-8 text-center text-sm text-muted">
              Real numbers for your market on the call.{" "}
              <BookCallLink className="font-semibold text-accent-deep hover:text-accent">
                book a free call →
              </BookCallLink>
            </p>
            <div className="mt-4 text-center">
              <SectionMoreLink href="/pricing" label="View full pricing →" className="mt-0" />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="scroll-mt-24 section-muted section-padding">
        <Container className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-16">
          <div>
            <Reveal>
              <SectionHead
                eyebrow="Common questions"
                title="Questions Solar Owners Ask Us"
                description="Short, honest answers."
              />
            </Reveal>
            <FAQAccordion
              className="mx-0 max-w-none"
              groups={[
                {
                  items: [
                    { question: "Do Meta Ads work for solar businesses?", answer: "Yes  -  when they're set up to get booked site visits instead of cheap form fills. That's the difference between junk leads and real ones." },
                    { question: "How do you measure success?", answer: "By your cost per booked site visit, and how many visits turn into installs. Not likes, reach, or impressions." },
                    { question: "Do I own my ad account?", answer: "Yes, always. Your ad account, pixel, and leads stay in your name. We only get partner access." },
                    { question: "How does pricing work?", answer: "A simple monthly fee plus a part tied to booked visits. Your ad spend is separate and paid directly to Meta. We share real numbers on the call." },
                  ],
                },
              ]}
            />
            <SectionMoreLink href="/contact#faq" label="See all FAQs →" />
          </div>
          <HomeFAQVisual />
        </Container>
      </section>
    </>
  );
}
