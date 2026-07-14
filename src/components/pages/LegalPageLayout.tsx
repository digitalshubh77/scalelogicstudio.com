import Link from "next/link";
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
    <section className="bg-white section-padding">
      <Container className="max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition hover:text-ink"
        >
          ← Back to home
        </Link>

        <header className="mt-8 border-b border-line pb-8">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-muted">Legal document</p>
          <h1 className="mt-2 font-display text-[clamp(1.75rem,4vw,2.35rem)] font-extrabold leading-tight tracking-tight text-ink">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">{subtitle}</p>

          <ul className="mt-6 space-y-2 text-sm text-muted">
            {meta.map((item) => (
              <li key={item.label}>
                <span className="font-semibold text-ink">{item.label}:</span> {item.value}
              </li>
            ))}
          </ul>
        </header>

        <article className="legal-document mt-10">{children}</article>
      </Container>
    </section>
  );
}
