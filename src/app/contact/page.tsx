import { Container } from "@/components/ui/Container";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero, PageFinalCTA } from "@/components/pages/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import {
  ContactChannelsRow,
  ContactFAQAside,
  ContactPageAside,
} from "@/components/contact/ContactPageAside";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { FULL_FAQ_GROUPS } from "@/lib/faq-data";
import { PAGE_HERO_IMAGES } from "@/lib/page-hero-images";
import { BRAND_NAME } from "@/lib/constants";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata.contact;

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={
          <>
            Let&apos;s Talk About <span className="text-signal">Your Growth</span>
          </>
        }
        subtitle="Questions about Meta ads, booked site visits, or whether your area is open? Reach out. No sales scripts, just straight answers."
        image={PAGE_HERO_IMAGES.contact}
        imagePriority
        trustItems={["Reply within hours", "No pressure", "Solar specialists only"]}
      />

      <section className="section-white py-12 md:py-16">
        <Container>
          <Reveal>
            <SectionHead
              eyebrow="Get in touch"
              title="Message Us or Pick a Channel"
              description={`${BRAND_NAME} helps solar businesses get booked site visits from Meta ads.`}
            />
          </Reveal>

          <Reveal>
            <div className="mt-6">
              <ContactChannelsRow />
            </div>
          </Reveal>

          <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
            <ContactForm />
            <Reveal>
              <ContactPageAside />
            </Reveal>
          </div>
        </Container>
      </section>

      <section id="faq" className="scroll-mt-24 bg-surface/80 py-12 md:py-16">
        <Container>
          <Reveal>
            <SectionHead
              eyebrow="FAQ"
              title="Common Questions"
              description="Short answers. Still stuck? Message us above or book a free call."
            />
          </Reveal>

          <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_280px]">
            <FAQAccordion
              compact
              className="mx-0 max-w-none"
              groups={FULL_FAQ_GROUPS.map((g) => ({
                category: g.category,
                items: g.items.map((item) => ({ ...item })),
              }))}
            />
            <ContactFAQAside />
          </div>
        </Container>
      </section>

      <PageFinalCTA
        eyebrow="Ready?"
        title="Still Not Sure? Book a Free Call Instead"
        description="We'll tell you straight if we can help your solar business, or if we can't."
      />
    </>
  );
}
