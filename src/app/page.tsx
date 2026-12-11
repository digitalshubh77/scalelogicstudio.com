import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHead } from "@/components/ui/SectionHead";
import { Checklist } from "@/components/ui/Checklist";
import { BookCallLink } from "@/components/ui/Button";
import { PlusIcon } from "@/components/ui/Icons";
import { Reveal, RevealStagger, RevealItem } from "@/components/ui/Reveal";
import { Hero } from "@/components/sections/Hero";
import { GrowthShowcase } from "@/components/sections/GrowthShowcase";
import { ResultsCallout } from "@/components/sections/ResultsCallout";
import { EngineStory } from "@/components/sections/EngineStory";
import { PromisePanels } from "@/components/sections/PromisePanels";
import { BookingForm } from "@/components/sections/BookingForm";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { PageFinalCTA } from "@/components/pages/PageHero";
import { SectionMoreLink } from "@/components/ui/SectionMoreLink";
import { HOME_FAQ } from "@/lib/faq-data";
import { INDUSTRIES } from "@/lib/industries";
import { PAGE_HERO_IMAGES } from "@/lib/page-hero-images";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata.home;

const problems = [
  { title: "Spend up, sales flat", description: "Ads run every month, but sales don't grow." },
  { title: "Leads don't answer", description: "Many inquiries never pick up the phone." },
  { title: "Team wastes time", description: "Low-quality leads consume your sales team's energy." },
  { title: "Agency owns your data", description: "When you leave, all the learning stays with them." },
];

const pricing = [
  { payee: "Paid to us", title: "Management fee", description: "Covers building and running your Engine." },
  { payee: "Paid to us", title: "Performance part", description: "Tied to bookings or orders, so you pay for outcomes." },
  { payee: "Paid to Meta", title: "Your ad spend", description: "Paid directly to Meta. Fully transparent, no markup." },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="section-padding">
        <Container>
          <Reveal>
            <SectionHead
              title="New studio. Not new to Meta ads."
              description="Scale Logic Studio is built on 5+ years of running Meta ad campaigns. Every client gets the same three promises."
            />
          </Reveal>
          <PromisePanels />
        </Container>
      </section>

      <section className="section-muted section-padding">
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHead
              title="You don't have a lead problem. You have a lead quality problem."
              description="Most businesses running ads struggle with the same four things."
              className=""
            />
          </Reveal>
          <Reveal>
            <Checklist items={problems} negative />
          </Reveal>
        </Container>
      </section>

      <GrowthShowcase />

      <section id="how-it-works" className="section-dark section-padding scroll-mt-16">
        <Container>
          <Reveal>
            <SectionHead
              title="The Site-Survey Engine™"
              description="The same four steps run behind every campaign, whatever you sell. You own the ad account and data behind every step."
            />
          </Reveal>
          <EngineStory />
          <SectionMoreLink href="/how-it-works" label="See the full process" className="mt-12" />
        </Container>
      </section>

      <section id="industries" className="section-padding scroll-mt-16">
        <Container>
          <Reveal>
            <SectionHead
              title="Different industries. One clear goal for each."
              description="A travel agency and a solar dealer don't need the same ad. We pick the result that earns you money, then build the campaign around it."
            />
          </Reveal>
          <RevealStagger className="border-b border-line">
            {INDUSTRIES.map((item) => (
              <RevealItem key={item.name}>
                <div className="group relative grid grid-cols-[6rem_minmax(0,1fr)] items-center gap-x-6 gap-y-3 border-t border-line py-5 lg:grid-cols-[9rem_minmax(0,1.1fr)_minmax(0,1.6fr)] lg:gap-x-10">
                  <span
                    className="absolute -top-px left-0 h-0.5 w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden
                  />
                  <div className="relative mx-2 h-20 -skew-x-[12deg] overflow-hidden lg:h-24">
                    <div className="absolute inset-y-0 -inset-x-4 skew-x-[12deg]">
                      <Image
                        src={item.image.src}
                        alt=""
                        fill
                        sizes="180px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{item.name}</h3>
                    <p className="mt-1 text-lg font-semibold text-accent first-letter:uppercase">{item.outcome}</p>
                  </div>
                  <p className="col-span-2 leading-relaxed text-muted lg:col-span-1 lg:text-lg">{item.description}</p>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
            <p className="text-lg">
              Don&apos;t see your industry?{" "}
              <BookCallLink className="font-semibold text-accent underline underline-offset-4 hover:text-accent-deep">
                Ask us on a free call
              </BookCallLink>
            </p>
            <SectionMoreLink href="/who-we-help" label="See how we work with solar" className="" />
          </div>
        </Container>
      </section>

      <section id="results" className="section-muted section-padding scroll-mt-16">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHead
              title="Real numbers, on your call"
              description="We track bookings and cost per booking live. We share those numbers with you on a call, not as marketing claims here. A few areas are still open."
              className=""
            />
            <SectionMoreLink href="/results" label="See how we measure results" className="mt-6" />
          </Reveal>
          <Reveal>
            <ResultsCallout />
          </Reveal>
        </Container>
      </section>

      <section id="about" className="section-padding scroll-mt-16">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-lg lg:aspect-square">
            <Image
              src={PAGE_HERO_IMAGES.team.src}
              alt={PAGE_HERO_IMAGES.team.alt}
              fill
              sizes="(max-width: 1023px) 100vw, 560px"
              className="object-cover"
            />
          </Reveal>
          <Reveal>
            <SectionHead
              title="A partner who answers for results"
              description="We care about the quality of every lead, because that is what you can sell to. No shared leads. No lock-in. Just honest reporting and results you can measure."
              className="mb-8"
            />
            <Checklist
              items={[
                { title: "Built for your industry", description: "Ads, audience and follow-up planned around how your customers buy." },
                { title: "Fast support", description: "Leads answered within minutes." },
                { title: "Transparent reporting", description: "See your cost per booking or order, live." },
              ]}
            />
            <SectionMoreLink href="/about" label="Learn about us" />
          </Reveal>
        </Container>
      </section>

      <section id="pricing" className="section-muted section-padding scroll-mt-16">
        <Container>
          <Reveal>
            <SectionHead
              title="Honest pricing. No race to the bottom."
              description="A monthly fee plus performance tied to results. Ad spend goes directly to Meta."
            />
            <div className="grid divide-y divide-line rounded-xl border border-line bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
              {pricing.map((item, i) => (
                <div key={item.title} className="relative p-7 md:p-9">
                  {i > 0 && (
                    <span
                      className="absolute left-7 top-0 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-accent text-white md:left-0 md:top-1/2 md:-translate-x-1/2"
                      aria-hidden
                    >
                      <PlusIcon className="h-5 w-5" />
                    </span>
                  )}
                  <p className="mb-2 font-semibold text-accent">{item.payee}</p>
                  <h3 className="text-2xl font-bold">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{item.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
              <p className="text-lg">
                Want real numbers for your market?{" "}
                <BookCallLink className="font-semibold text-accent underline underline-offset-4 hover:text-accent-deep">
                  Book a free call
                </BookCallLink>
              </p>
              <SectionMoreLink href="/pricing" label="View full pricing" className="" />
            </div>
          </Reveal>
        </Container>
      </section>

      <section id="faq" className="section-padding scroll-mt-16">
        <Container className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-20">
          <Reveal>
            <SectionHead
              title="Questions business owners ask us"
              description="Short, honest answers."
              className=""
            />
            <SectionMoreLink href="/contact#faq" label="See all FAQs" className="mt-6" />
          </Reveal>
          <FAQAccordion groups={[{ items: HOME_FAQ.map((item) => ({ ...item })) }]} />
        </Container>
      </section>

      <PageFinalCTA
        title="Ready for ads that bring real customers?"
        description="One business per area. You own everything. Real numbers on the call, not marketing claims."
        aside={
          <div className="w-full rounded-xl bg-white p-6 text-text shadow-[var(--shadow-panel)] sm:p-8 lg:max-w-[460px] lg:justify-self-end">
            <BookingForm compact />
          </div>
        }
      />
    </>
  );
}
