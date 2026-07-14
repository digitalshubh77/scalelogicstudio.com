"use client";

import { motion, useReducedMotion } from "framer-motion";

const accentStyles = {
  amber: {
    border: "border-accent/25",
    bg: "bg-gradient-to-br from-accent/12 via-white to-white",
    icon: "bg-accent/15 text-accent-deep ring-accent/20",
    dot: "bg-accent",
  },
  teal: {
    border: "border-signal/25",
    bg: "bg-gradient-to-br from-signal/10 via-white to-white",
    icon: "bg-signal/15 text-signal ring-signal/20",
    dot: "bg-signal",
  },
  coral: {
    border: "border-[#FF6B4A]/25",
    bg: "bg-gradient-to-br from-[#FF6B4A]/8 via-white to-white",
    icon: "bg-[#FF6B4A]/12 text-[#E05535] ring-[#FF6B4A]/20",
    dot: "bg-[#FF6B4A]",
  },
  ink: {
    border: "border-ink/15",
    bg: "bg-gradient-to-br from-ink/[0.04] via-white to-white",
    icon: "bg-ink/8 text-ink ring-ink/10",
    dot: "bg-ink",
  },
} as const;

type Accent = keyof typeof accentStyles;

export function ColorCard({
  title,
  description,
  icon,
  accent,
  href,
  showMore,
}: {
  title: string;
  description: string;
  icon?: React.ReactNode;
  accent: Accent;
  href?: string;
  showMore?: boolean;
}) {
  const reduce = useReducedMotion();
  const styles = accentStyles[accent];

  const inner = (
    <motion.div
      className={`group relative h-full overflow-hidden rounded-3xl border p-5 shadow-[0_8px_32px_rgba(11,21,36,0.06)] sm:p-7 md:p-8 ${styles.border} ${styles.bg}`}
      whileHover={reduce ? undefined : { y: -6, boxShadow: "0 24px 56px rgba(11,21,36,0.12)" }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={`absolute left-0 top-0 h-1 w-full origin-left ${styles.dot} opacity-60 transition-transform duration-500 group-hover:scale-x-110`} />
      {icon && (
        <motion.div
          className={`mb-5 grid h-12 w-12 place-items-center rounded-2xl ring-1 ${styles.icon}`}
          whileHover={reduce ? undefined : { rotate: [0, -6, 6, 0], scale: 1.06 }}
          transition={{ duration: 0.45 }}
        >
          <div className="h-6 w-6 [&_svg]:h-full [&_svg]:w-full [&_svg]:stroke-current">{icon}</div>
        </motion.div>
      )}
      <h3 className="mb-2 text-lg font-bold tracking-tight text-ink">{title}</h3>
      <p className="text-[15px] leading-relaxed text-muted">{description}</p>
      {showMore && (
        <span className="mt-5 inline-flex items-center gap-1 font-display text-sm font-bold text-accent-deep transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent">
          Learn More →
        </span>
      )}
    </motion.div>
  );

  if (href) return <a href={href} className="block h-full">{inner}</a>;
  return inner;
}
