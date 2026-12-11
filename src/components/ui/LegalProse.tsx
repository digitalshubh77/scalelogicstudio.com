export function LegalSection({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="mb-3 text-xl font-bold md:text-2xl">{title}</h2>
      <div className="space-y-3 leading-relaxed text-text [&_a]:font-semibold [&_a]:text-accent [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:ml-5 [&_ul]:list-disc [&_ul]:space-y-1.5">
        {children}
      </div>
    </section>
  );
}

export function LegalDisclaimer({ children }: { children: React.ReactNode }) {
  return <p className="mt-12 border-t border-line pt-6 leading-relaxed text-muted">{children}</p>;
}
