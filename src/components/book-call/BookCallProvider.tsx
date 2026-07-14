"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BookingForm } from "@/components/sections/BookingForm";
import { BOOKING_URL } from "@/lib/constants";

type BookCallContextValue = {
  open: () => void;
  close: () => void;
  isOpen: boolean;
};

const BookCallContext = createContext<BookCallContextValue | null>(null);

export function useBookCall() {
  const ctx = useContext(BookCallContext);
  if (!ctx) throw new Error("useBookCall must be used within BookCallProvider");
  return ctx;
}

export function BookCallProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const reduce = useReducedMotion();

  const open = useCallback(() => {
    if (BOOKING_URL) {
      window.open(BOOKING_URL, "_blank", "noopener,noreferrer");
      return;
    }
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  return (
    <BookCallContext.Provider value={{ open, close, isOpen }}>
      {children}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close booking form"
              className="fixed inset-0 z-[80] bg-[#030810]/75 backdrop-blur-[4px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Book a free strategy call"
              className="fixed inset-x-4 top-[12%] z-[85] mx-auto max-w-md overflow-hidden rounded-2xl border border-white/15 bg-white shadow-[0_28px_70px_rgba(0,0,0,0.55)] ring-1 ring-white/10 sm:inset-x-auto sm:left-1/2 sm:w-full sm:max-w-md sm:-translate-x-1/2"
              initial={reduce ? false : { opacity: 0, y: 32, scale: 0.94 }}
              animate={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="hero-booking-card flex items-center justify-between gap-3 border-b border-line/50 bg-gradient-to-r from-accent/15 via-[#fff8ef] to-signal/10 px-4 py-3">
                <div>
                  <p className="bk-eyebrow font-mono text-[9px] font-bold uppercase tracking-[0.14em]">Free strategy call</p>
                  <p className="bk-title font-display text-[13px] font-bold">Book in 60 seconds</p>
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-line/70 bg-white text-ink transition hover:bg-surface"
                >
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                    <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
              <div className="hero-booking-card px-4 py-3.5 md:px-5 md:py-4">
                <BookingForm compact hideHeader />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </BookCallContext.Provider>
  );
}
