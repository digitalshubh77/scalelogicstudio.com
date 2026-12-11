import { LegalPageLayout } from "@/components/pages/LegalPageLayout";
import { LegalSection, LegalDisclaimer } from "@/components/ui/LegalProse";
import { BRAND_NAME, EMAIL, PHONE, LEGAL_UPDATED_DATE } from "@/lib/constants";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata.terms;

const meta = [
  { label: "Last updated", value: LEGAL_UPDATED_DATE },
  { label: "Entity", value: `${BRAND_NAME} (Proprietor: Shubham Patil)` },
  { label: "Location", value: "Sangli, Maharashtra, India" },
  { label: "Contact", value: `${EMAIL} · ${PHONE}` },
];

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms & Conditions"
      subtitle="The terms that govern your use of this website and our Meta advertising services for solar businesses."
      meta={meta}
    >
      <div className="space-y-10">
        <LegalSection id="about-terms" title="1. About these terms">
          <p>
            These Terms govern your use of this website and any services provided by {BRAND_NAME}{" "}(Proprietor: Shubham
            Patil). By using the site or our services, you agree to these Terms.
          </p>
        </LegalSection>

        <LegalSection id="services" title="2. Our services">
          <p>
            We provide Meta advertising and lead-generation services for solar businesses, designed to generate booked
            site visits. The scope, fees and timelines for any engagement are set out in a separate written agreement,
            which prevails over general statements here.
          </p>
          <p>Results shown on this site are for information only and are not a promise of identical results.</p>
        </LegalSection>

        <LegalSection id="ip" title="3. Intellectual property">
          <p>
            All content and the &quot;Site-Survey Engine™&quot; name and framework are the property of {BRAND_NAME}{" "}and
            may not be reproduced without written consent.
          </p>
        </LegalSection>

        <LegalSection id="fees" title="4. Fees, ad spend &amp; payments">
          <p>
            Service fees are as agreed in your proposal.{" "}
            <strong>Advertising spend is separate and paid by you directly to Meta from your own account.</strong>{" "}We do
            not hold or mark up your ad spend.
          </p>
        </LegalSection>

        <LegalSection id="ownership" title="5. Account &amp; asset ownership">
          <p>
            Your Meta Business Manager, ad account, pixel, lead data and creative remain owned by you. We use partner
            access for the engagement; on termination, you keep these assets and we remove our access on request.
          </p>
        </LegalSection>

        <LegalSection id="guarantee" title="6. Performance guarantee (if applicable)">
          <p>
            Where offered, a guarantee is set out in your written agreement and is <strong>conditional</strong> - for
            example, applying only where you respond to leads within the agreed time, maintain the agreed budget, attend
            scheduled visits, and don&apos;t pause campaigns without agreement.
          </p>
        </LegalSection>

        <LegalSection id="responsibilities" title="7. Client responsibilities">
          <p>
            You agree to provide timely access to your accounts, follow up with leads promptly, maintain the agreed
            budget, and ensure your own offers and claims are accurate and lawful.
          </p>
        </LegalSection>

        <LegalSection id="refunds" title="8. Refunds &amp; cancellation">
          <p>
            Engagements are month-to-month after an initial build period (or as specified in your agreement). Either
            party may end with 30 days&apos; written notice. Management fees for services already rendered are
            non-refundable. Ad spend is paid directly to Meta and is not refundable by us.
          </p>
        </LegalSection>

        <LegalSection id="liability" title="9. Limitation of liability">
          <p>
            To the maximum extent permitted by law, our total liability shall not exceed the management fees paid to us
            for the one month preceding the claim. We are not liable for indirect or consequential losses, or for
            third-party platform actions outside our reasonable control.
          </p>
        </LegalSection>

        <LegalSection id="law" title="10. Governing law &amp; jurisdiction">
          <p>
            These Terms are governed by the laws of India. Any dispute is subject to the exclusive jurisdiction of the
            courts at Sangli, Maharashtra.
          </p>
        </LegalSection>

        <LegalSection id="changes" title="11. Changes">
          <p>We may update these Terms. Continued use after changes means you accept the updated Terms.</p>
        </LegalSection>

        <LegalDisclaimer>
          These Terms are for general information and are not legal advice. We recommend a qualified legal professional
          review and finalise them before publishing.
        </LegalDisclaimer>
      </div>
    </LegalPageLayout>
  );
}
