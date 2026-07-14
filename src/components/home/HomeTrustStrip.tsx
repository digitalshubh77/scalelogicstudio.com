"use client";

import { motion, useReducedMotion } from "framer-motion";
import { HOME_TRUST_POINTS } from "@/lib/constants";

export function HomeTrustStrip() {
  const reduce = useReducedMotion();

  return (
    <div className="mt-8 border-t border-white/10 pt-6 md:mt-10 md:pt-7">
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
        {HOME_TRUST_POINTS.map((item, i) => (
          <motion.div
            key={item}
            className="hero-trust-pill rounded-xl px-3 py-2.5 text-center md:text-left"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: 0.45 + i * 0.06, duration: 0.45 }}
          >
            <span className="flex items-center justify-center gap-1.5 text-[11px] font-medium md:justify-start md:text-xs">
              <span className="text-signal">✓</span>
              {item}
            </span>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm md:p-6"
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={reduce ? undefined : { opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.5 }}
      >
        <p className="font-display text-base font-bold text-white md:text-lg">New studio. Not new to Meta ads.</p>
        <p className="mt-2 text-sm leading-relaxed text-white/70 md:text-[15px]">
          Scale Logic Studio is solar-only — but it&apos;s built on 5+ years of running Meta ad campaigns. We don&apos;t
          post client numbers on this site. On your call, we&apos;ll walk you through real booked-visit costs, live.
        </p>
      </motion.div>
    </div>
  );
}
