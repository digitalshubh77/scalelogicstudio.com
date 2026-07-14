"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BookingForm } from "@/components/sections/BookingForm";

type HeroBookingCardProps = {
  id?: string;
};

export function HeroBookingCard({ id = "hero-book-call" }: HeroBookingCardProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      id={id}
      className="hero-booking-card scroll-mt-24 w-full overflow-hidden rounded-2xl border border-white/15 bg-white shadow-[0_20px_48px_rgba(0,0,0,0.42)] ring-1 ring-white/10"
      initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
      animate={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.2, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex items-center justify-between gap-3 border-b border-line/50 bg-gradient-to-r from-accent/15 via-[#fff8ef] to-signal/10 px-4 py-2.5 md:px-5">
        <div>
          <p className="bk-eyebrow font-mono text-[9px] font-bold uppercase tracking-[0.14em]">Free strategy call</p>
          <p className="bk-title font-display text-[13px] font-bold leading-tight">Book in 60 seconds</p>
        </div>
        <span className="bk-live hidden rounded-full border border-signal/30 bg-signal/15 px-2 py-0.5 font-mono text-[9px] font-bold sm:inline-flex">
          LIVE
        </span>
      </div>
      <div className="bg-white px-4 py-3.5 md:px-5 md:py-4">
        <BookingForm compact hideHeader />
      </div>
    </motion.div>
  );
}
