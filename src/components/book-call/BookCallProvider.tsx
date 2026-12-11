"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { BookingForm } from "@/components/sections/BookingForm";
import { CrossIcon } from "@/components/ui/Icons";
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
      <MotionConfig reducedMotion="user">
      {children}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close booking form"
              className="fixed inset-0 z-[90] bg-ink/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Book a free strategy call"
              className="fixed inset-x-4 inset-y-0 z-[95] m-auto h-fit max-h-[calc(100dvh-2rem)] max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-[var(--shadow-panel)] md:p-8"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold">Book a free strategy call</h2>
                  <p className="mt-1.5 text-muted">Takes about a minute. We reply on WhatsApp.</p>
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className="-mr-2 -mt-2 grid h-11 w-11 shrink-0 place-items-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-ink"
                >
                  <CrossIcon />
                </button>
              </div>
              <BookingForm compact hideHeader idPrefix="modal" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
      </MotionConfig>
    </BookCallContext.Provider>
  );
}
