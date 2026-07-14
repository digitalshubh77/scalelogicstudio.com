"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AnimatedGrowthChart } from "@/components/ui/AnimatedGrowthChart";
import { cn } from "@/lib/utils";

export type DashboardStat = {
  label: string;
  value: string;
  delta?: string;
  accent?: string;
};

type CampaignDashboardVisualProps = {
  chartIdSuffix: string;
  autoPlay?: boolean;
  className?: string;
  glow?: boolean;
  panelTitle?: string;
  footnote?: string;
  stats?: DashboardStat[];
  chips?: { label: string; dotClass: string; position: "tl" | "br" }[];
};

const defaultStats: DashboardStat[] = [
  { label: "New leads", value: "156", delta: "+28%", accent: "text-signal" },
  { label: "Booked", value: "89", accent: "text-ink" },
  { label: "Show-up", value: "78%", accent: "text-accent-deep" },
];

const defaultChips = [
  { label: "+28% Leads", dotClass: "bg-signal", position: "tl" as const },
  { label: "Live ROI", dotClass: "bg-accent", position: "br" as const },
];

export function CampaignDashboardVisual({
  chartIdSuffix,
  autoPlay = false,
  className,
  glow = true,
  panelTitle = "Campaign performance",
  footnote = "Last 8 weeks",
  stats = defaultStats,
  chips = defaultChips,
}: CampaignDashboardVisualProps) {
  const reduce = useReducedMotion();

  return (
    <div className={cn("hero-dm-showcase relative mx-auto w-full max-w-[580px]", className)}>
      {glow && (
        <div
          className="hero-dm-glow pointer-events-none absolute -inset-4 rounded-[2.5rem] md:-inset-6"
          aria-hidden
        />
      )}

      <div className="hero-dm-stage relative">
        {chips.map((chip, i) => (
          <motion.div
            key={chip.label}
            className={cn(
              "hero-dm-chip absolute z-[3]",
              chip.position === "tl"
                ? "left-3 top-3 sm:left-4 sm:top-4 md:-left-3 md:top-[10%]"
                : "bottom-3 right-3 sm:bottom-4 sm:right-4 md:-right-3 md:bottom-[12%]",
            )}
            initial={reduce ? false : { opacity: 0, x: chip.position === "tl" ? -12 : 12 }}
            whileInView={reduce ? undefined : { opacity: 1, x: 0, y: [0, chip.position === "tl" ? -5 : -6, 0] }}
            viewport={{ once: true }}
            transition={{
              opacity: { delay: 0.35 + i * 0.12, duration: 0.5 },
              x: { delay: 0.35 + i * 0.12, duration: 0.5 },
              y: { duration: 4.5 + i * 0.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 + i * 0.2 },
            }}
          >
            <span className={cn("hero-dm-chip-dot", chip.dotClass)} />
            {chip.label}
          </motion.div>
        ))}

        <div className="hero-dm-panel-head mb-4 flex items-center gap-3 pt-8 sm:pt-2">
          <div className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <span className="hero-dm-panel-muted ml-auto font-mono text-[10px] font-semibold uppercase tracking-[0.12em]">
            {panelTitle}
          </span>
        </div>

        <div className="hero-dashboard-stats mb-5 grid grid-cols-3 gap-3 border-b border-line/50 pb-4 sm:gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.08, duration: 0.45 }}
            >
              <p className="hero-dm-panel-muted font-mono text-[9px] font-semibold uppercase tracking-wider sm:text-[10px]">
                {s.label}
              </p>
              <p
                className={cn(
                  "hero-dm-panel-value mt-0.5 font-display text-xl font-extrabold sm:text-2xl",
                  s.accent ?? "text-ink",
                )}
              >
                {s.value}
                {s.delta && (
                  <span className="ml-1.5 text-xs font-bold text-signal sm:text-sm">{s.delta}</span>
                )}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="hero-chart-well">
          <AnimatedGrowthChart
            autoPlay={autoPlay}
            idSuffix={chartIdSuffix}
            size="hero"
            className="block h-full w-full"
          />
        </div>

        <div className="hero-dm-panel-foot mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs">
          <span className="flex items-center gap-2">
            <i className="inline-block h-1.5 w-5 rounded-full bg-accent" />
            Booked visits growth
          </span>
          <span className="font-mono text-[9px] uppercase tracking-wide opacity-70">{footnote}</span>
        </div>
      </div>
    </div>
  );
}
