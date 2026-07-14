"use client";

import { motion, useReducedMotion } from "framer-motion";
import { TiltCard } from "./TiltCard";
import { cn } from "@/lib/utils";

type OptRow = {
  icon: string;
  label: string;
  desc: string;
  variant?: "dim" | "win" | "default";
};

export function DashboardPanel({
  tag,
  title = "What we optimise for",
  rows,
  metricLabel,
  metricValue,
  tilt = true,
  animated = false,
  className,
}: {
  tag?: string;
  title?: string;
  rows: OptRow[];
  metricLabel: string;
  metricValue: string;
  tilt?: boolean;
  animated?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();

  const panel = (
    <motion.div
      className={cn(
        "relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-[#152238]/95 to-[#0c1628]/98 p-7 text-white shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] backdrop-blur-sm md:p-8",
        className,
      )}
      initial={animated && !reduce ? { opacity: 0, y: 32, scale: 0.92, rotateX: 8 } : false}
      animate={animated && !reduce ? { opacity: 1, y: 0, scale: 1, rotateX: 0 } : undefined}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent/10 blur-2xl"
        animate={animated && !reduce ? { scale: [1, 1.25, 1], opacity: [0.5, 0.85, 0.5] } : undefined}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-signal/8 blur-2xl"
        animate={animated && !reduce ? { scale: [1, 1.2, 1], opacity: [0.35, 0.6, 0.35] } : undefined}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      />

      {tag && (
        <motion.span
          className="absolute -top-3 right-6 rounded-full bg-gradient-to-r from-accent to-accent-deep px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-ink shadow-lg"
          initial={animated && !reduce ? { opacity: 0, y: -16, scale: 0.75 } : false}
          animate={animated && !reduce ? { opacity: 1, y: 0, scale: 1 } : undefined}
          transition={{ delay: 0.35, type: "spring", stiffness: 420, damping: 22 }}
        >
          {tag}
        </motion.span>
      )}

      <motion.div
        className="mb-5 flex items-center justify-between border-b border-white/10 pb-4"
        initial={animated && !reduce ? { opacity: 0, x: -12 } : false}
        animate={animated && !reduce ? { opacity: 1, x: 0 } : undefined}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">{title}</span>
        <motion.span
          className="flex items-center gap-1.5 rounded-full bg-signal/10 px-2.5 py-1 font-mono text-[10px] text-signal ring-1 ring-signal/20"
          animate={animated && !reduce ? { scale: [1, 1.04, 1] } : undefined}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulse-dot" />
          LIVE
        </motion.span>
      </motion.div>

      {rows.map((row, i) => (
        <motion.div
          key={row.label}
          className={cn(
            "mb-3 flex items-center gap-3.5 rounded-2xl border px-4 py-3.5 transition-colors",
            row.variant === "dim" && "border-white/8 bg-white/[0.02] opacity-50",
            row.variant === "win" &&
              "border-accent/30 bg-accent/10 shadow-[0_0_40px_rgba(242,169,60,0.08)]",
            row.variant === "default" && "border-white/10 bg-white/[0.03]",
          )}
          initial={animated && !reduce ? { opacity: 0, x: 24, scale: 0.96 } : false}
          animate={
            animated && !reduce
              ? {
                  opacity: row.variant === "dim" ? 0.5 : 1,
                  x: 0,
                  scale: 1,
                  ...(row.variant === "win"
                    ? {
                        boxShadow: [
                          "0 0 40px rgba(242,169,60,0.08)",
                          "0 0 52px rgba(242,169,60,0.24)",
                          "0 0 40px rgba(242,169,60,0.08)",
                        ],
                      }
                    : {}),
                }
              : undefined
          }
          transition={{
            delay: animated ? 0.45 + i * 0.18 : 0,
            duration: row.variant === "win" ? 2.4 : 0.55,
            repeat: row.variant === "win" && animated ? Infinity : 0,
            ease: [0.16, 1, 0.3, 1],
          }}
          whileHover={animated && !reduce && row.variant === "win" ? { scale: 1.02, x: -2 } : undefined}
        >
          <motion.span
            className={cn(
              "grid h-9 w-9 flex-none place-items-center rounded-xl text-sm font-bold",
              row.variant === "win"
                ? "bg-gradient-to-br from-accent to-accent-deep font-display text-ink"
                : "bg-white/8 font-display text-white/60",
            )}
            initial={animated && !reduce ? { scale: 0, rotate: -90 } : false}
            animate={animated && !reduce ? { scale: 1, rotate: 0 } : undefined}
            transition={{ delay: 0.55 + i * 0.18, type: "spring", stiffness: 380, damping: 18 }}
          >
            {row.icon}
          </motion.span>
          <div>
            <div className="font-display text-[15px] font-bold">{row.label}</div>
            <div className="text-[13px] text-white/55">{row.desc}</div>
          </div>
        </motion.div>
      ))}

      <motion.div
        className="mt-5 flex items-baseline justify-between rounded-xl bg-white/[0.04] px-4 py-3.5 ring-1 ring-white/8"
        initial={animated && !reduce ? { opacity: 0, y: 16 } : false}
        animate={animated && !reduce ? { opacity: 1, y: 0 } : undefined}
        transition={{ delay: 0.85, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">{metricLabel}</span>
        <motion.span
          className="font-mono text-base font-bold text-accent"
          initial={animated && !reduce ? { opacity: 0, scale: 0.85 } : false}
          animate={animated && !reduce ? { opacity: 1, scale: 1 } : undefined}
          transition={{ delay: 1, type: "spring", stiffness: 300, damping: 20 }}
        >
          {metricValue}
        </motion.span>
      </motion.div>
    </motion.div>
  );

  if (tilt) return <TiltCard intensity={10}>{panel}</TiltCard>;
  return panel;
}
