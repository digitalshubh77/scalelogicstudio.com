import { Container } from "@/components/ui/Container";
import { SectionHead } from "@/components/ui/SectionHead";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealStagger, RevealItem } from "@/components/ui/Reveal";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { PageFinalCTA } from "@/components/pages/PageHero";
import {
  CompareChecklist,
  GuaranteeBar,
  ResultsHighlightCard,
  DarkFeatureGrid,
} from "@/components/pages/PageBlocks";
import { BookingForm } from "@/components/sections/BookingForm";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { SOLAR_LANDING_FAQ } from "@/lib/faq-data";

export default function SolarLeadsPage() {
  return (
    <>
      <section className="hero-dark relative overflow-hidden bg-ink pb-14 pt-10 md:pb-20 md:pt-14">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(900px 500px at 80% 16%, rgba(242,169,60,0.16), transparent 60%), radial-gradient(700px 600px at 6% 90%, rgba(52,199,181,0.1), transparent 60%)",
          }}
        />
        <Container className="relative z-[1] grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <span className="hero-eyebrow hero-eyebrow-glow mb-4 inline-flex rounded-full px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
              For Solar Dealers, EPCs & Installers
            </span>
            <h1 className="hero-title text-[clamp(1.75rem,4.5vw,3rem)] font-black leading-[1.08] tracking-[-0.03em]">
              Get Booked Solar <span className="text-signal">Site Visits</span>  -  Not Junk Leads
            </h1>
            <p className="hero-subtitle mt-5 max-w-xl text-base leading-relaxed md:text-lg">
              We run Meta ads that put real, ready-to-buy homeowners on your calendar  -  measured by cost per booked visit, not empty form fills.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {[
                "You own your ad account, pixel and leads",
                "One solar business per area  -  your competitor can't join",
                "Booked-visit guarantee, in writing",
              ].map((item) => (
                <span key={item} className="flex items-center gap-2 text-sm text-white/70">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-signal/20 text-[10px] font-bold text-signal">✓</span>
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <div id="book" className="rounded-3xl bg-white p-7 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.6)] md:p-8">
              <BookingForm compact />
            </div>
          </Reveal>
        </Container>
      </section>

      <GuaranteeBar
        items={[
          "You own everything",
          "One business per area",
          "Cost per booked visit",
          "5-minute follow-up",
        ]}
      />

      <section className="section-white section-padding">
        <Container>
          <Reveal>
            <SectionHead
              center
              eyebrow="Sound familiar?"
              title="You're Paying for Leads That Never Pick Up"
              description="If this is your last quarter, you're not alone."
            />
          </Reveal>
          <RevealStagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Spend Up, Sales Flat", description: "Ads run every month, but installations don't grow." },
              { title: "Leads Don't Answer", description: "You pay for inquiries, then chase people who ghost." },
              { title: "Team Wastes Time", description: "Renters and \"just looking\" burn your sales hours." },
              { title: "No-Shows", description: "Vans drive out to visits that never happen." },
            ].map((item) => (
              <RevealItem key={item.title}>
                <FeatureCard title={item.title} description={item.description} tilt />
              </RevealItem>
            ))}
          </RevealStagger>
        </Container>
      </section>

      <section className="section-dark relative overflow-hidden bg-ink section-padding">
        <Container className="relative z-[1]">
          <Reveal>
            <SectionHead
              center
              eyebrow="Our Process"
              title="The Site-Survey Engine™"
              description="Four steps that turn ad clicks into booked site visits."
              lightEyebrow
              dark
            />
          </Reveal>
          <DarkFeatureGrid
            items={[
              { title: "01 · Reach", description: "The right homeowners in your area, before they search." },
              { title: "02 · Filter", description: "Time-wasters removed before they reach your team." },
              { title: "03 · Optimize", description: "We train Meta to find people who actually book." },
              { title: "04 · Respond Fast", description: "Every lead gets WhatsApp + a call within minutes." },
            ]}
          />
          <Reveal>
            <div className="mt-9 text-center">
              <Button href="#book">Check If Your Area Is Open</Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-white section-padding">
        <Container className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHead
              eyebrow="Why us"
              title="Different From Every Agency That Burned You"
              description="We do one thing only: get solar businesses booked site visits with paid ads. No shared leads, no lock-in, no vanity reports."
            />
          </Reveal>
          <CompareChecklist
            items={[
              { title: "You own everything", description: "Ad account, pixel and leads stay in your name." },
              { title: "One business per area", description: "Your competitor can't hire us locally." },
              { title: "Booked-visit guarantee", description: "In writing, with clear conditions." },
              { title: "Transparent reporting", description: "Your cost per booked visit, live." },
            ]}
          />
        </Container>
      </section>

      <section className="section-muted section-padding">
        <Container>
          <ResultsHighlightCard
            pill="A few areas still open"
            title="We're Choosing Our First Solar Partners"
            description="We're a new, focused studio  -  and we'd rather be honest than show numbers we can't back up yet. We're onboarding our first partners now. If your area is open, you could be one."
            ctaHref="#book"
          />
        </Container>
      </section>

      <section className="section-white section-padding">
        <Container>
          <Reveal>
            <SectionHead center eyebrow="Quick answers" title="Before You Ask" />
          </Reveal>
          <FAQAccordion
            groups={[{ items: SOLAR_LANDING_FAQ.map((item) => ({ ...item })) }]}
          />
        </Container>
      </section>

      <PageFinalCTA
        title="See What Your Cost Per Booked Visit Could Be"
        description="Free 30-minute call. We'll map your funnel, estimate your numbers, and tell you honestly if we're a fit  -  no pressure."
      />
    </>
  );
}
