"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { PAGE_HERO_IMAGES } from "@/lib/page-hero-images";

const pledges = [
  { label: "Solar focus", value: "100%", hint: "No other industries" },
  { label: "Data ownership", value: "Yours", hint: "Account, pixel, leads" },
  { label: "Local exclusivity", value: "1 / area", hint: "No shared leads" },
];

export function AboutStandardsVisual() {
  const reduce = useReducedMotion();
  const img = PAGE_HERO_IMAGES["who-we-help"];

  return (
    <motion.div
      className="relative lg:sticky lg:top-28"
      initial={reduce ? false : { opacity: 0, x: 24 }}
      whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="relative overflow-hidden rounded-3xl border border-line shadow-[0_20px_48px_rgba(11,21,36,0.08)]">
        <Image
          src={img.src}
          alt={img.alt}
          width={560}
          height={420}
          sizes="(max-width: 1024px) 100vw, 480px"
          className="aspect-[4/3] h-auto w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white/60">
            Non-negotiables
          </p>
          <p className="mt-1 font-display text-xl font-bold text-white md:text-2xl">
            Standards we won&apos;t bend for anyone
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {pledges.map((item, i) => (
          <motion.div
            key={item.label}
            className="rounded-2xl border border-line/70 bg-white p-4 text-center shadow-sm"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 + i * 0.08, duration: 0.45 }}
          >
            <p className="font-display text-lg font-extrabold text-accent-deep">{item.value}</p>
            <p className="mt-0.5 font-display text-xs font-bold text-ink">{item.label}</p>
            <p className="mt-1 text-[11px] leading-snug text-muted">{item.hint}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-4 rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/10 via-white to-signal/5 p-5">
        <p className="font-display text-sm font-bold text-ink">&quot;We&apos;d rather turn work away than break a standard.&quot;</p>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          If your area is taken, your budget isn&apos;t right, or we can&apos;t deliver booked visits, we&apos;ll say so upfront.
        </p>
      </div>
    </motion.div>
  );
}
