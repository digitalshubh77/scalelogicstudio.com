import { Reveal, RevealStagger, RevealItem } from "@/components/ui/Reveal";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { CheckIcon } from "@/components/ui/Icons";

type Step = { num: string; title: string; whatWeDo: string; whyItMatters: string };

export function HowItWorksSteps({ steps }: { steps: Step[] }) {
  return (
    <>
      <ol className="border-b border-line">
        {steps.map((step, i) => (
          <li key={step.num} className="border-t border-line py-9 md:py-11">
            <Reveal className="grid gap-x-10 gap-y-5 md:grid-cols-[3.5rem_minmax(0,1fr)] lg:grid-cols-[3.5rem_minmax(0,1.15fr)_minmax(0,1fr)]">
              <span className="font-display text-5xl font-extrabold leading-none text-accent">{i + 1}</span>
              <div>
                <h3 className="text-2xl font-bold">{step.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-text">{step.whatWeDo}</p>
              </div>
              <div className="md:col-start-2 lg:col-start-3 lg:pt-1">
                <p className="font-semibold text-ink">Why it matters</p>
                <p className="mt-2 leading-relaxed text-muted">{step.whyItMatters}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
      <p className="mt-8 flex gap-3 text-lg font-semibold text-ink">
        <CheckIcon className="mt-0.5 h-6 w-6 flex-none text-accent" />
        You own the ad account, pixel, leads and creative behind all four steps.
      </p>
    </>
  );
}

export function HowItWorksCompare() {
  return (
    <div className="overflow-hidden rounded-xl border border-line">
      <div className="bg-surface p-7 md:p-8">
        <p className="font-semibold text-danger">The old way</p>
        <p className="mt-2 font-display text-xl font-bold text-ink">Form fills, junk leads, no-shows</p>
        <p className="mt-3 leading-relaxed text-muted">
          Ads optimised for the cheapest click. No filter. Slow follow-up. Then everyone says Facebook doesn&apos;t work.
        </p>
      </div>
      <div className="bg-accent p-7 text-white md:p-8">
        <p className="font-semibold text-white/85">The Engine way</p>
        <p className="mt-2 font-display text-xl font-bold">Booked visits, qualified buyers, installs</p>
        <p className="mt-3 leading-relaxed text-white/90">
          Meta learns who books. Leads are filtered first. WhatsApp and calls go out in minutes, not tomorrow morning.
        </p>
      </div>
    </div>
  );
}

export function HowItWorksDeliverables({ items }: { items: { title: string; description: string }[] }) {
  return (
    <RevealStagger className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <RevealItem key={item.title}>
          <FeatureCard title={item.title} description={item.description} />
        </RevealItem>
      ))}
    </RevealStagger>
  );
}

export function HowItWorksPhaseLine({
  items,
}: {
  items: { phase: string; title: string; description: string }[];
}) {
  return (
    <RevealStagger className="grid gap-x-8 gap-y-10 md:grid-cols-3">
      {items.map((item) => (
        <RevealItem key={item.phase}>
          <div className="relative border-t-2 border-accent pt-6">
            <span className="absolute -top-[7px] left-0.5 h-3 w-6 -skew-x-[24deg] bg-accent" aria-hidden />
            <p className="font-semibold text-accent">{item.phase}</p>
            <h3 className="mt-1 text-2xl font-bold">{item.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{item.description}</p>
          </div>
        </RevealItem>
      ))}
    </RevealStagger>
  );
}
