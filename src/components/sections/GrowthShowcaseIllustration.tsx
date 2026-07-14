"use client";

import { motion, useReducedMotion } from "framer-motion";

function FloatWrap({
  children,
  delay = 0,
  y = 12,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      animate={{ y: [0, -y, 0] }}
      transition={{ duration: 4.5 + delay, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {children}
    </motion.div>
  );
}

function StatCard({
  label,
  value,
  change,
  icon,
  className,
}: {
  label: string;
  value: string;
  change: string;
  icon: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-white/80 bg-white/95 p-3 shadow-[0_12px_32px_rgba(11,21,36,0.12)] backdrop-blur-sm ${className ?? ""}`}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted">{label}</span>
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-signal/12 text-signal">{icon}</span>
      </div>
      <div className="flex items-end gap-2">
        <span className="font-display text-2xl font-extrabold text-ink">{value}</span>
        <span className="mb-0.5 rounded-md bg-signal/12 px-1.5 py-0.5 text-[11px] font-bold text-signal">{change}</span>
      </div>
    </div>
  );
}

export function GrowthShowcaseIllustration() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[520px] [perspective:1200px]">
      {/* Soft backdrop */}
      <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-signal/8 via-white to-accent/10" />

      {/* Decorative leaves + solar */}
      <FloatWrap delay={0.6} y={8} className="absolute -left-2 top-[18%] z-[1]">
        <div className="flex items-end gap-1 opacity-90">
          <div className="h-14 w-8 rounded-full bg-gradient-to-t from-emerald-600/80 to-emerald-400/60 blur-[0.5px]" style={{ borderRadius: "50% 50% 20% 20%" }} />
          <div className="h-10 w-6 rounded-full bg-gradient-to-t from-emerald-700/70 to-emerald-500/50" style={{ borderRadius: "50% 50% 30% 30%" }} />
        </div>
      </FloatWrap>

      <FloatWrap delay={1.1} y={10} className="absolute right-[4%] top-[8%] z-[1]">
        <div className="grid h-16 w-20 grid-cols-2 gap-1 rounded-lg border border-slate-300/60 bg-gradient-to-br from-slate-700 to-slate-900 p-1.5 shadow-lg">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="rounded-sm bg-gradient-to-br from-blue-400/80 to-blue-600/90" />
          ))}
        </div>
      </FloatWrap>

      {/* Floating stat cards */}
      <FloatWrap delay={0.2} y={14} className="absolute -left-3 top-[6%] z-[3] w-[42%]">
        <StatCard
          label="New Leads"
          value="156"
          change="+28%"
          icon={
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          }
        />
      </FloatWrap>

      <FloatWrap delay={0.5} y={16} className="absolute -left-1 top-[38%] z-[3] w-[44%]">
        <StatCard
          label="Booked Visits"
          value="89"
          change="+18%"
          icon={
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
          }
        />
      </FloatWrap>

      {/* Main monitor */}
      <motion.div
        className="relative z-[2] mx-auto mt-16 w-[78%]"
        initial={reduce ? false : { opacity: 0, y: 30, rotateX: 8 }}
        whileInView={reduce ? undefined : { opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="overflow-hidden rounded-2xl border-[6px] border-slate-200 bg-white shadow-[0_28px_60px_rgba(11,21,36,0.18)]">
          {/* Screen header */}
          <div className="flex items-center gap-1.5 border-b border-line/60 bg-slate-50 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-red-400" />
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>

          <div className="bg-gradient-to-br from-slate-50 to-white p-4 md:p-5">
            <div className="mb-3 flex items-start justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Booked Site Visits</p>
                <div className="mt-1 flex items-end gap-2">
                  <span className="font-display text-3xl font-extrabold text-ink">268</span>
                  <span className="mb-1 rounded-md bg-signal/15 px-2 py-0.5 text-xs font-bold text-signal">+32%</span>
                </div>
              </div>
              <div className="relative h-14 w-14">
                <svg viewBox="0 0 56 56" className="h-full w-full -rotate-90">
                  <circle cx="28" cy="28" r="22" fill="none" stroke="#ebe8e1" strokeWidth="5" />
                  <motion.circle
                    cx="28"
                    cy="28"
                    r="22"
                    fill="none"
                    stroke="#34c7b5"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray="138"
                    initial={{ strokeDashoffset: 138 }}
                    whileInView={{ strokeDashoffset: 35 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
                  />
                </svg>
                <span className="absolute inset-0 grid place-items-center text-[11px] font-bold text-ink">75%</span>
              </div>
            </div>

            {/* Line chart */}
            <svg viewBox="0 0 280 90" className="h-auto w-full">
              <defs>
                <linearGradient id="showcaseArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34c7b5" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#34c7b5" stopOpacity="0" />
                </linearGradient>
              </defs>
              <motion.path
                d="M0,72 L40,68 L80,58 L120,52 L160,38 L200,28 L240,18 L280,8 L280,90 L0,90 Z"
                fill="url(#showcaseArea)"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6 }}
              />
              <motion.path
                d="M0,72 L40,68 L80,58 L120,52 L160,38 L200,28 L240,18 L280,8"
                fill="none"
                stroke="#34c7b5"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              />
              {/* Mini bars */}
              {[20, 55, 90, 125, 160, 195, 230].map((x, i) => (
                <motion.rect
                  key={x}
                  x={x}
                  y={65 - i * 4}
                  width="12"
                  height={8 + i * 3}
                  rx="2"
                  fill="#0b1524"
                  fillOpacity={0.12 + i * 0.04}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + i * 0.06, duration: 0.4 }}
                  style={{ transformOrigin: `${x + 6}px 90px` }}
                />
              ))}
            </svg>
          </div>
        </div>

        {/* Monitor stand */}
        <div className="mx-auto h-3 w-[38%] rounded-b-md bg-gradient-to-b from-slate-300 to-slate-400" />
        <div className="mx-auto -mt-0.5 h-1.5 w-[52%] rounded-full bg-slate-300/80" />
      </motion.div>

      {/* Clipboard */}
      <FloatWrap delay={0.8} y={10} className="absolute bottom-[22%] left-[8%] z-[3]">
        <div className="w-16 rounded-xl border border-slate-200 bg-white p-2.5 shadow-[0_16px_36px_rgba(11,21,36,0.14)]">
          <div className="mx-auto mb-2 h-2 w-8 rounded-full bg-slate-300" />
          {[0, 1, 2].map((i) => (
            <div key={i} className="mb-1.5 flex items-center gap-1.5">
              <span className="grid h-4 w-4 place-items-center rounded bg-signal/15 text-[9px] font-bold text-signal">✓</span>
              <span className="h-1 flex-1 rounded-full bg-slate-200" />
            </div>
          ))}
        </div>
      </FloatWrap>

      {/* Bar chart + arrow */}
      <FloatWrap delay={0.3} y={12} className="absolute bottom-[18%] right-[6%] z-[3]">
        <div className="relative rounded-2xl border border-white/80 bg-white/95 p-3 shadow-[0_16px_36px_rgba(11,21,36,0.14)]">
          <div className="flex items-end gap-1.5">
            {[14, 22, 18, 28, 24].map((h, i) => (
              <motion.div
                key={i}
                className="w-3 rounded-sm bg-gradient-to-t from-ink/70 to-signal/80"
                initial={{ height: 0 }}
                whileInView={{ height: h }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.08, duration: 0.45 }}
              />
            ))}
          </div>
          <motion.svg
            viewBox="0 0 24 24"
            className="absolute -right-3 -top-3 h-8 w-8 text-emerald-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            <path d="M7 17l5-5 5 5M12 12V3" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
        </div>
      </FloatWrap>

      {/* Target */}
      <FloatWrap delay={1.4} y={8} className="absolute bottom-[6%] right-[18%] z-[3]">
        <div className="relative grid h-16 w-16 place-items-center rounded-full border-4 border-ink/10 bg-white shadow-[0_12px_28px_rgba(11,21,36,0.12)]">
          <div className="absolute inset-2 rounded-full border-[3px] border-signal/40" />
          <div className="absolute inset-5 rounded-full border-[3px] border-signal/60" />
          <div className="h-3 w-3 rounded-full bg-signal" />
          <motion.div
            className="absolute -right-1 top-2 h-0.5 w-10 origin-left rotate-[35deg] bg-ink/70"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9, duration: 0.4 }}
          />
        </div>
      </FloatWrap>

      {/* Ground shadow */}
      <div className="absolute bottom-0 left-1/2 h-8 w-[70%] -translate-x-1/2 rounded-[100%] bg-ink/8 blur-xl" />
    </div>
  );
}
