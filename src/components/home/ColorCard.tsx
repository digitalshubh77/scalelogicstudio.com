"use client";

import { useCallback, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const accentStyles = {
  amber: {
    tint: "card-tint-amber",
    glow: "card-premium-glow--amber",
    bar: "bg-accent",
    icon: "text-accent-deep bg-accent/10 ring-1 ring-accent/20",
    glowColor: "rgba(245, 166, 35, 0.14)",
  },
  teal: {
    tint: "card-tint-teal",
    glow: "card-premium-glow--teal",
    bar: "bg-signal",
    icon: "text-signal-deep bg-signal/10 ring-1 ring-signal/20",
    glowColor: "rgba(16, 185, 129, 0.12)",
  },
  coral: {
    tint: "card-tint-coral",
    glow: "card-premium-glow--coral",
    bar: "bg-coral",
    icon: "text-coral bg-coral/10 ring-1 ring-coral/20",
    glowColor: "rgba(248, 113, 113, 0.1)",
  },
  ink: {
    tint: "card-tint-ink",
    glow: "card-premium-glow--ink",
    bar: "bg-ink-2",
    icon: "text-ink bg-ink/5 ring-1 ring-ink/10",
    glowColor: "rgba(15, 23, 42, 0.06)",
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
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  const handleMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (reduce) return;
      const rect = e.currentTarget.getBoundingClientRect();
      setSpot({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      });
    },
    [reduce],
  );

  const inner = (
    <motion.div
      className={`card-premium ${styles.tint} group relative h-full overflow-hidden rounded-3xl border p-5 sm:p-7 md:p-8`}
      style={
        {
          "--spot-x": `${spot.x}%`,
          "--spot-y": `${spot.y}%`,
          "--glow-color": styles.glowColor,
        } as React.CSSProperties
      }
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot({ x: 50, y: 50 })}
    >
      <div className={`card-premium-glow ${styles.glow}`} aria-hidden />
      <div className={`card-premium-accent-bar ${styles.bar}`} aria-hidden />
      <div className="card-premium-floor" aria-hidden />

      <div className="card-premium-body">
        {icon && (
          <motion.div
            className={`card-premium-icon mb-5 rounded-xl ${styles.icon}`}
            whileHover={reduce ? undefined : { scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <div className="h-6 w-6 [&_svg]:h-full [&_svg]:w-full [&_svg]:stroke-current">
              {icon}
            </div>
          </motion.div>
        )}
        <h3 className="mb-2.5 text-lg font-extrabold tracking-tight text-ink">{title}</h3>
        <p className="text-[15px] leading-relaxed text-muted">{description}</p>
        {showMore && (
          <span className="card-premium-cta">
            Learn More
            <span className="card-premium-cta-icon" aria-hidden>
              →
            </span>
          </span>
        )}
      </div>
    </motion.div>
  );

  if (href) return <a href={href} className="block h-full">{inner}</a>;
  return inner;
}
