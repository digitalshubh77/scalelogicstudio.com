"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { cn } from "@/lib/utils";

export function StepBlock({
  num,
  title,
  whatWeDo,
  whyItMatters,
}: {
  num: string;
  title: string;
  whatWeDo: string;
  whyItMatters: string;
}) {
  return (
    <Reveal>
      <div className="mb-4 grid gap-4 rounded-2xl border border-line/70 bg-white p-6 shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)] sm:grid-cols-[auto_1fr] sm:gap-6 sm:p-8">
        <div className="grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br from-accent to-accent-deep font-mono text-xl font-bold text-ink shadow-[0_10px_26px_rgba(242,169,60,0.4)]">
          {num}
        </div>
        <div>
          <h3 className="mb-4 font-display text-xl font-bold text-ink md:text-2xl">{title}</h3>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
            <div>
              <b className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-accent-deep">
                What we do
              </b>
              <p className="text-[15px] leading-relaxed text-muted">{whatWeDo}</p>
            </div>
            <div>
              <b className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-accent-deep">
                Why it matters
              </b>
              <p className="text-[15px] leading-relaxed text-muted">{whyItMatters}</p>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function SegmentBlock({
  tag,
  title,
  description,
  problem,
  help,
  id,
}: {
  tag: string;
  title: string;
  description: string;
  problem: string;
  help: string;
  id?: string;
}) {
  return (
    <Reveal>
      <div id={id} className="mb-5 rounded-3xl border border-line/70 bg-white p-7 shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)] md:p-10">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-accent-deep">{tag}</span>
        <h3 className="mt-2 font-display text-2xl font-bold text-ink md:text-[26px]">{title}</h3>
        <p className="mt-3 text-base text-muted">{description}</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-6">
          <div>
            <b className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-accent-deep">
              The problem
            </b>
            <p className="text-sm leading-relaxed text-muted">{problem}</p>
          </div>
          <div>
            <b className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-wider text-accent-deep">
              How we help
            </b>
            <p className="text-sm leading-relaxed text-muted">{help}</p>
          </div>
        </div>
        <Button href="/book-a-call" className="mt-6">
          Check If Your Area Is Open
        </Button>
      </div>
    </Reveal>
  );
}

export function NumberList({ items }: { items: { title: string; description: string }[] }) {
  return (
    <ol className="list-none">
      {items.map((item, i) => (
        <li key={item.title} className="flex gap-4 border-b border-line py-5 last:border-0">
          <span className="pt-0.5 font-mono text-sm font-bold text-accent-deep">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <b className="block font-display text-base font-bold text-ink">{item.title}</b>
            <span className="mt-0.5 block text-sm text-muted">{item.description}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function CompareChecklist({
  items,
  variant = "positive",
}: {
  items: { title: string; description: string }[];
  variant?: "positive" | "negative" | "numbered";
}) {
  return (
    <div className="divide-y divide-line/60 overflow-hidden rounded-3xl border border-line/70 bg-white p-2 shadow-[var(--shadow-card)]">
      {items.map((item, i) => (
        <div key={item.title} className="flex items-start gap-3.5 px-5 py-4 md:px-6 md:py-5">
          <span
            className={cn(
              "grid h-7 w-7 flex-none place-items-center rounded-lg text-xs font-bold",
              variant === "negative"
                ? "bg-red-50 text-red-500 ring-1 ring-red-100"
                : variant === "numbered"
                  ? "bg-gradient-to-br from-accent to-accent-deep font-mono text-ink"
                  : "bg-gradient-to-br from-accent/20 to-accent/5 font-display text-accent-deep ring-1 ring-accent/15",
            )}
          >
            {variant === "negative" ? "✕" : variant === "numbered" ? i + 1 : "✓"}
          </span>
          <div>
            <b className="block font-display text-base font-bold text-ink">{item.title}</b>
            <span className="mt-0.5 block text-sm leading-relaxed text-muted">{item.description}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function TimelineCards({
  items,
}: {
  items: { phase: string; title: string; description: string }[];
}) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((item) => (
        <Reveal key={item.phase}>
          <div className="h-full rounded-2xl border border-line/70 bg-white p-7 shadow-[var(--shadow-soft)]">
            <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-accent-deep">
              {item.phase}
            </div>
            <h3 className="mt-2 font-display text-lg font-bold text-ink">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function NegativePills({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm text-[#8a6a4a]"
        >
          ✕ {item}
        </span>
      ))}
    </div>
  );
}

export function ResultsHighlightCard({
  pill,
  title,
  description,
  ctaHref = "/book-a-call",
  ctaLabel = "Check If Your Area Is Open",
}: {
  pill?: string;
  title: string;
  description: string;
  ctaHref?: string;
  ctaLabel?: string;
}) {
  return (
    <Reveal>
      <div className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-line/70 bg-white px-8 py-10 text-center shadow-[var(--shadow-card)] md:px-12 md:py-12">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent-2 via-accent to-accent-deep" />
        {pill && (
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-signal/25 bg-signal/10 px-4 py-2 font-mono text-xs font-semibold text-signal">
            <span className="h-2 w-2 rounded-full bg-signal animate-pulse-dot" />
            {pill}
          </span>
        )}
        <h3 className="font-display text-2xl font-extrabold text-ink md:text-[28px]">{title}</h3>
        <p className="mx-auto mt-4 max-w-lg text-base text-muted">{description}</p>
        <Button href={ctaHref} className="mt-6">
          {ctaLabel}
        </Button>
      </div>
    </Reveal>
  );
}

export function GuaranteeBar({ items }: { items: string[] }) {
  return (
    <section className="border-y border-line bg-white py-8">
      <div className="mx-auto flex max-w-[1180px] flex-wrap justify-center gap-x-8 gap-y-3 px-4 sm:px-6">
        {items.map((item) => (
          <span key={item} className="flex items-center gap-2.5 font-display text-sm font-bold text-ink md:text-[15px]">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-deep text-sm text-ink">
              ✓
            </span>
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}

export function DarkFeatureGrid({ items }: { items: { title: string; description: string }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <Reveal key={item.title}>
          <div className="h-full rounded-2xl border border-white/10 bg-ink-2 p-6">
            <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/70">{item.description}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function MetricCardsGrid({ items }: { items: { title: string; description: string }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <Reveal key={item.title}>
          <FeatureCard title={item.title} description={item.description} tilt />
        </Reveal>
      ))}
    </div>
  );
}
