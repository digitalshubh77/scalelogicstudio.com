import { Container } from "@/components/ui/Container";
import { SectionHead } from "@/components/ui/SectionHead";
import { Button } from "@/components/ui/Button";
import { Checklist } from "@/components/ui/Checklist";
import { Reveal } from "@/components/ui/Reveal";
import { PageFinalCTA } from "@/components/pages/PageHero";
import { FeatureColumns, GuaranteeBar } from "@/components/pages/PageBlocks";
import { BookingForm } from "@/components/sections/BookingForm";
import { EnginePipeline } from "@/components/sections/EnginePipeline";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { SOLAR_LANDING_FAQ } from "@/lib/faq-data";

export default function SolarLeadsPage() {
  return (
    <>
      <section className="bg-surface">
        <Container className="grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="font-semibold text-accent">For solar dealers, EPCs and installers</p>
            <h1 className="mt-3 text-[clamp(2.25rem,4.6vw,3.75rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">
              Get booked solar <span className="text-accent">site visits</span>, not junk leads
            </h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed">
              We run Meta ads that put real, ready-to-buy homeowners on your calendar, measured by cost per booked visit,
              not empty form fills.
            </p>
            <Checklist
              className="mt-8 max-w-[34rem]"
              items={[
                { title: "You own your ad account, pixel and leads" },
                { title: "One solar business per area. Your competitor can't join" },
                { title: "Booked-visit guarantee, in writing" },
              ]}
            />
          </div>
          <div
            id="book"
            className="w-full scroll-mt-24 rounded-xl border border-line bg-white p-6 shadow-[var(--shadow-panel)] sm:p-8 lg:ml-auto lg:max-w-[460px]"
          >
            <BookingForm compact />
          </div>
        </Container>
      </section>

      <GuaranteeBar
        items={["You own everything", "One business per area", "Cost per booked visit", "5-minute follow-up"]}
      />

      <section className="section-padding">
        <Container>
          <Reveal>
            <SectionHead
              title="You're paying for leads that never pick up"
              description="If this is your last quarter, you're not alone."
            />
          </Reveal>
          <FeatureColumns
            items={[
              { title: "Spend up, sales flat", description: "Ads run every month, but installations don't grow." },
              { title: "Leads don't answer", description: "You pay for inquiries, then chase people who ghost." },
              { title: "Team wastes time", description: "Renters and \"just looking\" burn your sales hours." },
              { title: "No-shows", description: "Vans drive out to visits that never happen." },
            ]}
          />
        </Container>
      </section>

      <section className="section-dark section-padding">
        <Container>
          <Reveal>
            <SectionHead
              title="The Site-Survey Engine™"
              description="Four steps that turn ad clicks into booked site visits."
            />
          </Reveal>
          <EnginePipeline
            stages={[
              { title: "Reach", description: "The right homeowners in your area, before they search." },
              { title: "Filter", description: "Time-wasters removed before they reach your team." },
              { title: "Optimize", description: "We train Meta to find people who actually book." },
              { title: "Respond fast", description: "Every lead gets WhatsApp and a call within minutes." },
            ]}
          />
          <Button href="#book" className="mt-12">
            Check if your area is open
          </Button>
        </Container>
      </section>

      <section className="section-padding">
        <Container className="grid items-start gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHead
              title="Different from every agency that burned you"
              description="We do one thing only: get solar businesses booked site visits with paid ads. No shared leads, no lock-in, no vanity reports."
              className=""
            />
          </Reveal>
          <Checklist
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
          <Reveal>
            <SectionHead
              title="We're choosing our first solar partners"
              description="We're a new, focused studio, and we'd rather be honest than show numbers we can't back up yet. We're onboarding our first partners now. If your area is open, you could be one."
              className="mb-8"
            />
            <Button href="#book">Check if your area is open</Button>
          </Reveal>
        </Container>
      </section>

      <section className="section-padding">
        <Container className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-20">
          <SectionHead title="Before you ask" className="" />
          <FAQAccordion groups={[{ items: SOLAR_LANDING_FAQ.map((item) => ({ ...item })) }]} />
        </Container>
      </section>

      <PageFinalCTA
        title="See what your cost per booked visit could be"
        description="Free 30-minute call. We'll map your funnel, estimate your numbers, and tell you honestly if we're a fit. No pressure."
      />
    </>
  );
}
