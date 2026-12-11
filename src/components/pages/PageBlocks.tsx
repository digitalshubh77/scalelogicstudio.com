import { RevealStagger, RevealItem } from "@/components/ui/Reveal";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { CheckIcon } from "@/components/ui/Icons";
import { Container } from "@/components/ui/Container";

type Item = { title: string; description: string };

export function NumberList({ items }: { items: Item[] }) {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {items.map((item, i) => (
        <li key={item.title} className="flex gap-5 py-5">
          <span className="w-5 flex-none font-display text-xl font-bold leading-snug text-accent">{i + 1}</span>
          <div>
            <p className="text-lg font-semibold leading-snug text-ink">{item.title}</p>
            <p className="mt-1 text-muted">{item.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function FeatureColumns({ items }: { items: Item[] }) {
  return (
    <RevealStagger className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <RevealItem key={item.title}>
          <FeatureCard title={item.title} description={item.description} />
        </RevealItem>
      ))}
    </RevealStagger>
  );
}

export function GuaranteeBar({ items }: { items: string[] }) {
  return (
    <section className="section-dark">
      <Container>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-3 py-6 font-semibold text-white lg:flex lg:justify-between">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <CheckIcon className="mt-0.5 h-5 w-5 flex-none text-accent-light" />
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
