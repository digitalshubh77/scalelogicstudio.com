import { LegalPageLayout } from "@/components/pages/LegalPageLayout";
import { LegalSection, LegalDisclaimer } from "@/components/ui/LegalProse";
import { BRAND_NAME, EMAIL, PHONE, LEGAL_UPDATED_DATE } from "@/lib/constants";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata.privacy;

const meta = [
  { label: "Last updated", value: LEGAL_UPDATED_DATE },
  { label: "Entity", value: `${BRAND_NAME} (Proprietor: Shubham Patil)` },
  { label: "Location", value: "Sangli, Maharashtra, India" },
  { label: "Grievance contact", value: `${EMAIL} · ${PHONE}` },
];

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle="How we collect, use, and protect your personal data under India's Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025."
      meta={meta}
    >
      <div className="space-y-10">
        <LegalSection id="who-we-are" title="1. Who we are">
          <p>
            {BRAND_NAME}{" "}(&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is a digital marketing studio operated by
            Shubham Patil, based in Sangli, Maharashtra. We help solar businesses generate booked site visits using
            Meta (Facebook &amp; Instagram) ads.
          </p>
          <p>
            This policy explains how we handle your data under India&apos;s{" "}
            <strong>Digital Personal Data Protection Act, 2023</strong> and the{" "}
            <strong>DPDP Rules, 2025</strong>.
          </p>
        </LegalSection>

        <LegalSection id="data-collect" title="2. The data we collect">
          <p>Information you give us via forms, Meta lead forms, WhatsApp, calls or email:</p>
          <ul>
            <li>Name</li>
            <li>Phone / WhatsApp number</li>
            <li>Email address</li>
            <li>Business name and type</li>
            <li>Details about your business (e.g. ad budget, service area)</li>
          </ul>
          <p>
            We also collect basic website usage via cookies/analytics and advertising data via the{" "}
            <strong>Meta Pixel</strong> and <strong>Conversions API</strong>. We do not intentionally collect sensitive
            data.
          </p>
        </LegalSection>

        <LegalSection id="cookies" title="3. Cookies &amp; tracking">
          <p>
            This website uses cookies and similar technologies to understand how visitors use the site and to measure
            advertising performance. When you accept cookies on our site, we may use the Meta Pixel to track page views
            and form submissions (such as when you book a call or send an enquiry).
          </p>
          <p>
            You can control cookies through your browser settings. Declining cookies may limit some site features but
            will not block you from contacting us directly by phone, WhatsApp or email.
          </p>
        </LegalSection>

        <LegalSection id="data-use" title="4. How we use your data">
          <p>
            To respond to and contact you (including by WhatsApp), schedule your call, provide and improve our services,
            measure our advertising, and meet legal obligations. We process data based on your consent, which you can
            withdraw anytime.
          </p>
        </LegalSection>

        <LegalSection id="whatsapp" title="5. WhatsApp">
          <p>
            When you share your number, you consent to us contacting you on WhatsApp for confirmations and follow-ups.
            Reply &quot;STOP&quot; or email us to opt out.
          </p>
        </LegalSection>

        <LegalSection id="meta-pixel" title="6. Meta Pixel &amp; advertising">
          <p>
            We use the Meta Pixel and Conversions API to measure which ads lead to enquiries and booked visits.
            Meta&apos;s handling of data is governed by Meta&apos;s own policy.
          </p>
        </LegalSection>

        <LegalSection id="third-party" title="7. Third-party tools">
          <p>
            We may use analytics, scheduling, CRM and email tools that process data on our behalf, only to the extent
            needed to deliver our services.
          </p>
        </LegalSection>

        <LegalSection id="storage" title="8. Storage &amp; protection">
          <p>
            We keep your data only as long as needed or as required by law, then delete or anonymise it, and take
            reasonable measures to protect it.
          </p>
        </LegalSection>

        <LegalSection id="your-rights" title="9. Your rights (DPDP Act)">
          <p>
            You may access, correct, withdraw consent and request erasure, raise a grievance, and nominate another
            person to exercise your rights. Email <strong>{EMAIL}</strong>.
          </p>
        </LegalSection>

        <LegalSection id="grievance" title="10. Grievance contact">
          <p>
            Shubham Patil · {BRAND_NAME} · {EMAIL} · {PHONE}. If unsatisfied, you may escalate to the Data Protection
            Board of India.
          </p>
        </LegalSection>

        <LegalSection id="children" title="11. Children&apos;s data">
          <p>Our services are for solar businesses and are not directed at anyone under 18.</p>
        </LegalSection>

        <LegalSection id="changes" title="12. Changes">
          <p>We may update this policy. The &quot;Last updated&quot; date at the top shows the latest version.</p>
        </LegalSection>

        <LegalDisclaimer>
          This Privacy Policy is for general information and is not legal advice. We recommend confirming full DPDP
          compliance with a qualified professional before publishing.
        </LegalDisclaimer>
      </div>
    </LegalPageLayout>
  );
}
