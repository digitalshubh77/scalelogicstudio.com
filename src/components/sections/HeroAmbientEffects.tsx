"use client";

import { motion, useReducedMotion } from "framer-motion";

const dots = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${6 + (i * 4.1) % 90}%`,
  top: `${10 + (i * 6.7) % 80}%`,
  size: 2 + (i % 4),
  delay: (i % 7) * 0.35,
  duration: 3.5 + (i % 5),
  color: i % 3 === 0 ? "bg-signal/80" : i % 3 === 1 ? "bg-accent/70" : "bg-white/50",
}));

const streams = [
  "M0,40 Q120,10 240,35 T480,25",
  "M0,80 Q160,50 320,70 T640,55",
  "M0,120 Q200,90 400,110 T800,95",
];

export function HeroAmbientEffects() {
  const reduce = useReducedMotion();

  if (reduce) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Aurora blobs  -  teal + amber for digital marketing */}
      <motion.div
        className="absolute -left-[8%] top-[5%] h-[480px] w-[480px] rounded-full bg-signal/20 blur-[110px]"
        animate={{ x: [0, 50, -25, 0], y: [0, -35, 25, 0], scale: [1, 1.15, 0.92, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-[6%] top-[20%] h-[400px] w-[400px] rounded-full bg-accent/18 blur-[100px]"
        animate={{ x: [0, -40, 30, 0], y: [0, 30, -20, 0], scale: [1, 0.88, 1.1, 1] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
      />
      <motion.div
        className="absolute bottom-[0%] left-[30%] h-[320px] w-[320px] rounded-full bg-signal/12 blur-[90px]"
        animate={{ x: [0, 25, -35, 0], scale: [1, 1.2, 1, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
      />

      {/* Animated data-stream lines */}
      <svg
        className="hero-data-streams absolute inset-0 h-full w-full opacity-[0.12]"
        preserveAspectRatio="none"
        viewBox="0 0 800 200"
      >
        {streams.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            fill="none"
            stroke="#34c7b5"
            strokeWidth="1.5"
            strokeDasharray="8 12"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0.3, 0.8, 0.3], strokeDashoffset: [0, -40] }}
            transition={{
              pathLength: { duration: 2, delay: i * 0.4 },
              opacity: { duration: 4, repeat: Infinity, delay: i * 0.5 },
              strokeDashoffset: { duration: 3, repeat: Infinity, ease: "linear", delay: i * 0.3 },
            }}
          />
        ))}
      </svg>

      {/* Drifting grid */}
      <div className="hero-grid-drift absolute inset-0 opacity-[0.45]" />

      {/* Dot grid overlay */}
      <div className="hero-dot-grid absolute inset-0 opacity-40" />

      {/* Floating particles */}
      {dots.map((d) => (
        <motion.span
          key={d.id}
          className={`absolute rounded-full shadow-[0_0_14px_rgba(52,199,181,0.5)] ${d.color}`}
          style={{ left: d.left, top: d.top, width: d.size, height: d.size }}
          animate={{
            y: [0, -28, 0],
            x: [0, (d.id % 2 === 0 ? 8 : -8), 0],
            opacity: [0.15, 0.9, 0.15],
            scale: [1, 1.5, 1],
          }}
          transition={{ duration: d.duration, repeat: Infinity, ease: "easeInOut", delay: d.delay }}
        />
      ))}

      {/* Light sweep */}
      <motion.div
        className="absolute inset-y-0 w-[45%] bg-gradient-to-r from-transparent via-signal/[0.06] to-transparent"
        animate={{ x: ["-130%", "230%"] }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear", repeatDelay: 3 }}
      />

      {/* Vertical scan line */}
      <motion.div
        className="absolute inset-y-0 w-px bg-gradient-to-b from-transparent via-signal/30 to-transparent"
        animate={{ left: ["0%", "100%"] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
      />
    </div>
  );
}
