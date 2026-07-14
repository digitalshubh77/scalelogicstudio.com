"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

type AnimatedGrowthChartProps = {
  autoPlay?: boolean;
  className?: string;
  idSuffix?: string;
  size?: "compact" | "hero";
};

const compactLine = "M4,72 L36,66 L68,54 L100,48 L132,34 L164,24 L196,14 L228,8 L260,4";
const compactArea = `${compactLine} L260,80 L4,80 Z`;
const compactBars = [28, 52, 76, 100, 124, 148, 172, 196, 220];

/* Inset paths  -  room for glow dot + pulse ring without clipping */
const heroLine = "M44,118 C88,112 128,96 168,78 C208,60 248,40 288,26 C318,16 348,12 356,12";
const heroArea = `${heroLine} L356,132 L44,132 Z`;
const heroBars = [56, 92, 128, 164, 200, 236, 272, 308, 332];

export function AnimatedGrowthChart({
  autoPlay = false,
  className,
  idSuffix = "default",
  size = "compact",
}: AnimatedGrowthChartProps) {
  const reduce = useReducedMotion();
  const ref = useRef<SVGSVGElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const play = autoPlay || isInView;
  const gradId = `growth-area-${idSuffix}`;
  const glowId = `growth-glow-${idSuffix}`;
  const isHero = size === "hero";

  const viewBox = isHero ? "0 0 400 160" : "0 0 264 84";
  const linePath = isHero ? heroLine : compactLine;
  const areaPath = isHero ? heroArea : compactArea;
  const bars = isHero ? heroBars : compactBars;
  const endX = isHero ? 356 : 260;
  const endY = isHero ? 12 : 4;
  const baseY = isHero ? 132 : 80;

  if (reduce) {
    return (
      <svg
        ref={ref}
        viewBox={viewBox}
        className={className}
        preserveAspectRatio="xMidYMid meet"
        aria-hidden
      >
        <path d={areaPath} fill="rgba(52,199,181,0.25)" />
        <path d={linePath} fill="none" stroke="#34c7b5" strokeWidth={4} strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      className={className}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#34c7b5" stopOpacity={isHero ? 0.48 : 0.45} />
          <stop offset="55%" stopColor="#34c7b5" stopOpacity={isHero ? 0.18 : 0.15} />
          <stop offset="100%" stopColor="#34c7b5" stopOpacity="0" />
        </linearGradient>
        {isHero && (
          <filter id={glowId} x="-20%" y="-30%" width="140%" height="160%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        )}
      </defs>

      {isHero &&
        [48, 78, 108].map((y) => (
          <line
            key={y}
            x1="40"
            y1={y}
            x2="372"
            y2={y}
            stroke="#E2E8F0"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        ))}

      {bars.map((x, i) => (
        <motion.rect
          key={x}
          x={x}
          width={isHero ? 16 : 10}
          rx={isHero ? 4 : 2}
          fill="#0b1524"
          fillOpacity={isHero ? 0.07 + i * 0.022 : 0.14 + i * 0.03}
          initial={{ height: 0, y: baseY }}
          animate={
            play
              ? {
                  height: (isHero ? 12 : 10) + i * (isHero ? 5 : 3),
                  y: baseY - ((isHero ? 12 : 10) + i * (isHero ? 5 : 3)),
                }
              : { height: 0, y: baseY }
          }
          transition={{ duration: 0.5, delay: 0.35 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}

      {isHero && (
        <line x1="40" y1={baseY} x2="372" y2={baseY} stroke="#CBD5E1" strokeWidth="1.5" />
      )}

      <motion.path
        d={areaPath}
        fill={`url(#${gradId})`}
        initial={{ opacity: 0 }}
        animate={play ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
      />

      <motion.path
        d={linePath}
        fill="none"
        stroke="#34c7b5"
        strokeWidth={isHero ? 4.5 : 4}
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={isHero ? `url(#${glowId})` : undefined}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={play ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
        transition={{ duration: isHero ? 2 : 1.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
      />

      <motion.circle
        cx={endX}
        cy={endY}
        r={isHero ? 6 : 6}
        fill="#34c7b5"
        stroke="#ffffff"
        strokeWidth={isHero ? 2.5 : 0}
        initial={{ scale: 0, opacity: 0 }}
        animate={play ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ delay: isHero ? 1.8 : 1.6, duration: 0.35 }}
      />

      {play && (
        <motion.circle
          cx={endX}
          cy={endY}
          r={isHero ? 12 : 12}
          fill="#34c7b5"
          fillOpacity={0.28}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: [1, 1.55, 1], opacity: [0.45, 0, 0.45] }}
          transition={{ duration: 2.2, repeat: Infinity, delay: isHero ? 2 : 1.8 }}
        />
      )}
    </svg>
  );
}
