"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useId, useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";

const weeks = ["W1", "W2", "W3", "W4", "W5", "W6", "W7"];
const barData = [68, 62, 55, 50, 46, 42, 38];

export function GrowthChart() {
  const ref = useRef<HTMLDivElement>(null);
  const play = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const gradId = useId().replace(/:/g, "");
  const glowId = useId().replace(/:/g, "");
  const ringId = useId().replace(/:/g, "");

  return (
    <Reveal>
      <div ref={ref} className="w-full min-w-0">
        <div className="mb-5 flex items-end justify-between gap-3">
          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              Form fills vs booked visits
            </span>
            <p className="mt-1 font-display text-2xl font-extrabold text-ink md:text-3xl">
              +32% <span className="text-base font-semibold text-signal md:text-lg">booked visits</span>
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-surface px-2.5 py-1 font-mono text-[9px] uppercase tracking-wide text-muted ring-1 ring-line">
            Illustrative
          </span>
        </div>

        {/* Main chart  -  larger & polished */}
        <svg
          viewBox="0 0 420 220"
          className="block h-auto w-full max-h-[220px] sm:max-h-[240px] md:max-h-[260px] lg:max-h-[280px]"
          aria-label="Booked visits growth chart"
        >
          <defs>
            <linearGradient id={`g-${gradId}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F2A93C" stopOpacity="0.42" />
              <stop offset="55%" stopColor="#F2A93C" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#F2A93C" stopOpacity="0" />
            </linearGradient>
            <filter id={`gl-${glowId}`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Grid */}
          {[50, 90, 130, 170].map((y) => (
            <line
              key={y}
              x1="36"
              y1={y}
              x2="400"
              y2={y}
              stroke="#EBE8E1"
              strokeWidth="1"
              strokeDasharray="5 7"
            />
          ))}

          {/* Y-axis labels */}
          {["100", "75", "50", "25"].map((label, i) => (
            <text
              key={label}
              x="28"
              y={50 + i * 40 + 4}
              textAnchor="end"
              className="fill-muted"
              fontSize="9"
              fontFamily="var(--font-mono, monospace)"
            >
              {label}
            </text>
          ))}

          <line x1="36" y1="190" x2="400" y2="190" stroke="#E7E3DA" strokeWidth="1.5" />

          {/* Week labels */}
          {weeks.map((w, i) => (
            <text
              key={w}
              x={36 + i * 60.5}
              y="206"
              textAnchor="middle"
              className="fill-muted"
              fontSize="9"
              fontFamily="var(--font-mono, monospace)"
            >
              {w}
            </text>
          ))}

          {/* Area fill */}
          <motion.path
            d="M36,178 C100,174 150,158 220,118 S340,58 395,42 L395,190 L36,190 Z"
            fill={`url(#g-${gradId})`}
            initial={{ opacity: 0 }}
            animate={play ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
          />

          {/* Baseline  -  form fills */}
          <motion.path
            d="M36,172 C95,170 145,168 195,166 C255,164 320,168 395,166"
            fill="none"
            stroke="#9aa6b6"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="6 4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={play ? { pathLength: 1, opacity: 0.85 } : { pathLength: 0, opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Growth line  -  booked visits */}
          <motion.path
            d="M36,178 C100,168 150,148 220,112 S340,52 395,42"
            fill="none"
            stroke="#F2A93C"
            strokeWidth="4"
            strokeLinecap="round"
            filter={`url(#gl-${glowId})`}
            initial={{ pathLength: 0 }}
            animate={play ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 1.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Peak label */}
          {play && (
            <motion.g
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.4 }}
            >
              <rect x="352" y="18" width="52" height="22" rx="6" fill="#0b1524" />
              <text
                x="378"
                y="33"
                textAnchor="middle"
                fill="#F2A93C"
                fontSize="11"
                fontWeight="700"
                fontFamily="var(--font-display, sans-serif)"
              >
                +32%
              </text>
            </motion.g>
          )}

          {/* Endpoint dot + pulse */}
          {!reduce && play && (
            <>
              <motion.circle
                cx="395"
                cy="42"
                r="12"
                fill="#F2A93C"
                fillOpacity={0.25}
                initial={{ scale: 0 }}
                animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0, 0.4] }}
                transition={{ delay: 1.4, duration: 2, repeat: Infinity }}
              />
              <motion.circle
                cx="395"
                cy="42"
                r="6"
                fill="#F2A93C"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.35, duration: 0.35 }}
              />
            </>
          )}
        </svg>

        <div className="mt-4 flex flex-wrap gap-5 text-[13px] text-muted">
          <span className="flex items-center gap-2.5">
            <i className="inline-block h-1.5 w-6 rounded-full bg-[#9aa6b6]" />
            Form fills (flat)
          </span>
          <span className="flex items-center gap-2.5">
            <i className="inline-block h-1.5 w-6 rounded-full bg-accent" />
            Booked visits (growth)
          </span>
        </div>

        {/* Secondary stats  -  no nested cards */}
        <div className="mt-7 grid grid-cols-2 gap-8 border-t border-line/60 pt-6 sm:gap-10">
          <div>
            <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
              Cost per visit
            </p>
            <svg viewBox="0 0 180 72" className="h-auto w-full max-h-[72px]" aria-hidden>
              {barData.map((v, i) => {
                const h = (v / 68) * 52;
                const x = 8 + i * 23;
                return (
                  <motion.rect
                    key={i}
                    x={x}
                    width="14"
                    rx="3"
                    fill={i === barData.length - 1 ? "#34c7b5" : "#0b1524"}
                    fillOpacity={i === barData.length - 1 ? 1 : 0.12 + i * 0.03}
                    initial={{ height: 0, y: 62 }}
                    animate={play ? { height: h, y: 62 - h } : { height: 0, y: 62 }}
                    transition={{ duration: 0.45, delay: 0.45 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  />
                );
              })}
              <motion.path
                d="M15,28 L38,34 L61,40 L84,46 L107,50 L130,54 L153,58"
                fill="none"
                stroke="#34c7b5"
                strokeWidth="2"
                strokeDasharray="4 3"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={play ? { pathLength: 1, opacity: 0.75 } : { pathLength: 0, opacity: 0 }}
                transition={{ duration: 0.9, delay: 0.7 }}
              />
            </svg>
            <p className="mt-2 text-sm font-semibold text-signal">↓ 18% lower</p>
          </div>

          <div>
            <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
              Show-up rate
            </p>
            <div className="flex items-center gap-4">
              <svg viewBox="0 0 64 64" className="h-16 w-16 shrink-0 -rotate-90 sm:h-[72px] sm:w-[72px]" aria-hidden>
                <circle cx="32" cy="32" r="24" fill="none" stroke="#EBE8E1" strokeWidth="6" />
                <motion.circle
                  cx="32"
                  cy="32"
                  r="24"
                  fill="none"
                  stroke={`url(#r-${ringId})`}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={151}
                  initial={{ strokeDashoffset: 151 }}
                  animate={play ? { strokeDashoffset: 151 * 0.22 } : { strokeDashoffset: 151 }}
                  transition={{ duration: 1.2, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
                />
                <defs>
                  <linearGradient id={`r-${ringId}`} x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="#34c7b5" />
                    <stop offset="1" stopColor="#F2A93C" />
                  </linearGradient>
                </defs>
              </svg>
              <div>
                <span className="font-display text-2xl font-extrabold text-ink sm:text-3xl">78%</span>
                <p className="text-[13px] text-muted">Quality leads that arrive</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
