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
        title={
          <>
            Let&apos;s talk about <span className="text-accent">your growth</span>
          </>
        }
        subtitle="Questions about Meta ads, booked site visits, or whether your area is open? Reach out. No sales scripts, just straight answers."
        image={PAGE_HERO_IMAGES.contact}
        trustItems={["Reply within hours", "No pressure", "Solar specialists only"]}
      />

      <section className="section-white section-padding">
        <Container>
          <Reveal>
            <SectionHead
              title="Message us or pick a channel"
              description={`${BRAND_NAME} helps solar businesses get booked site visits from Meta ads.`}
            />
          </Reveal>

          <Reveal>
            <ContactChannelsRow />
          </Reveal>

          <div className="mt-12 grid items-start gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16">
            <ContactForm />
            <Reveal>
              <ContactPageAside />
            </Reveal>
          </div>
        </Container>
      </section>

      <section id="faq" className="section-muted scroll-mt-16 section-padding">
        <Container>
          <Reveal>
            <SectionHead
              title="Common questions"
              description="Short answers. Still stuck? Message us above or book a free call."
            />
          </Reveal>

          <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
            <FAQAccordion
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
        title="Still not sure? Book a free call instead"
        description="We'll tell you straight if we can help your solar business, or if we can't."
      />
    </>
  );
}
