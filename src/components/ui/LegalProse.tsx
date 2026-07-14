import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

/** @deprecated Use LegalPageLayout for full legal pages */
export function LegalProse({ children }: { children: React.ReactNode }) {
  return (
    <section className="section-white section-padding">
      <Container className="prose prose-slate mx-auto max-w-[820px] prose-headings:font-display prose-headings:font-bold prose-headings:text-ink prose-p:text-muted prose-li:text-muted prose-a:text-accent-deep">
        <Reveal>{children}</Reveal>
      </Container>
    </section>
  );
}

export function LegalSection({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="legal-section scroll-mt-24 border-b border-line/60 pb-8 last:border-b-0 last:pb-0">
      <h2 className="mb-4 font-display text-lg font-bold text-ink md:text-xl">{title}</h2>
      <div className="legal-section-body space-y-3 text-[15px] leading-relaxed text-muted [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:ml-5 [&_ul]:list-disc [&_ul]:space-y-1.5">
        {children}
      </div>
    </section>
  );
}

export function LegalDisclaimer({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-10 border-t border-line pt-6 text-sm italic leading-relaxed text-muted">{children}</p>
  );
}
