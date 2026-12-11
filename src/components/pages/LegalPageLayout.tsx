import { Container } from "@/components/ui/Container";

type MetaItem = { label: string; value: string };

export function LegalPageLayout({
  title,
  subtitle,
  meta,
  children,
}: {
  title: string;
  subtitle: string;
  meta: MetaItem[];
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="bg-surface py-14 md:py-20">
        <Container width="max-w-[820px]">
          <h1 className="text-[clamp(2.125rem,4.2vw,3.25rem)] font-extrabold">{title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-text">{subtitle}</p>
          <dl className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="text-[15px] text-muted">{item.label}</dt>
                <dd className="font-semibold text-ink [overflow-wrap:anywhere]">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </header>
      <Container width="max-w-[820px]" className="py-14 md:py-20">
        <article>{children}</article>
      </Container>
    </>
  );
}
