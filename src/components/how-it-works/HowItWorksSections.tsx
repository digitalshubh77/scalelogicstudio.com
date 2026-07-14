"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

type Step = {
  num: string;
  title: string;
  whatWeDo: string;
  whyItMatters: string;
};

export function HowItWorksSteps({ steps }: { steps: Step[] }) {
  const reduce = useReducedMotion();

  return (
    <div className="relative mt-8">
      <div className="absolute bottom-0 left-[18px] top-0 hidden w-px bg-gradient-to-b from-accent/40 via-line to-transparent md:block" aria-hidden />

      <ol className="space-y-0">
        {steps.map((step, i) => (
          <Reveal key={step.num} delay={i * 0.05}>
            <li className="relative border-b border-line/70 py-8 last:border-b-0 md:pl-14 md:py-10">
              <span className="mb-4 inline-flex font-mono text-sm font-bold text-accent-deep md:absolute md:left-0 md:top-10 md:mb-0">
                {step.num}
              </span>

              <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-10">
                <div>
                  <h3 className="font-display text-xl font-bold text-ink md:text-2xl">{step.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{step.whatWeDo}</p>
                </div>
                <div className="rounded-xl border-l-2 border-signal/40 bg-signal/[0.04] py-3 pl-4 pr-2 md:py-4 md:pl-5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-signal">Why it matters</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.whyItMatters}</p>
                </div>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>

      <motion.div
        className="mt-6 flex items-center gap-2 text-sm text-muted"
        initial={reduce ? false : { opacity: 0 }}
        whileInView={reduce ? undefined : { opacity: 1 }}
        viewport={{ once: true }}
      >
        <span className="grid h-5 w-5 place-items-center rounded-full bg-signal/15 text-[10px] font-bold text-signal">✓</span>
        You own the ad account, pixel, leads and creative behind all four steps.
      </motion.div>
    </div>
  );
}

export function HowItWorksCompare() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line/70">
      <div className="grid md:grid-cols-2">
        <div className="border-b border-line/70 bg-red-50/60 p-6 md:border-b-0 md:border-r md:p-8">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-red-500">The old way</p>
          <p className="mt-3 font-display text-lg font-bold text-ink">Form fills → junk leads → no-shows</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Ads optimised for the cheapest click. No filter. Slow follow-up. Then everyone says Facebook doesn&apos;t work.
          </p>
        </div>
        <div className="bg-gradient-to-br from-accent/8 via-white to-signal/5 p-6 md:p-8">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent-deep">The Engine way</p>
          <p className="mt-3 font-display text-lg font-bold text-ink">Booked visits → qualified → installs</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Meta learns who books. Leads are filtered first. WhatsApp and calls go out in minutes — not tomorrow morning.
          </p>
        </div>
      </div>
    </div>
  );
}

export function HowItWorksDeliverables({ items }: { items: { title: string; description: string }[] }) {
  return (
    <ul className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <Reveal key={item.title} delay={i * 0.04}>
          <li className="flex gap-3 border-t border-white/10 pt-4">
            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/20 text-[10px] font-bold text-accent">✓</span>
            <div>
              <p className="font-display text-sm font-bold text-white">{item.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-white/65">{item.description}</p>
            </div>
          </li>
        </Reveal>
      ))}
    </ul>
  );
}

export function HowItWorksPhaseLine({
  items,
}: {
  items: { phase: string; title: string; description: string }[];
}) {
  return (
    <div className="relative mt-8">
      <div className="absolute left-0 right-0 top-5 hidden h-px bg-line md:block" aria-hidden />
      <div className="grid gap-8 md:grid-cols-3 md:gap-6">
        {items.map((item, i) => (
          <Reveal key={item.phase} delay={i * 0.06}>
            <div className="relative md:pt-10 md:text-center">
              <span className="relative z-[1] mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-accent/30 bg-white font-mono text-xs font-bold text-accent-deep md:absolute md:left-1/2 md:top-0 md:mb-0 md:-translate-x-1/2">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent-deep">{item.phase}</p>
              <h3 className="mt-1 font-display text-lg font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
