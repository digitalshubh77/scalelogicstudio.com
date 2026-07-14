"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type FAQItem = { question: string; answer: string };
type FAQGroup = { category?: string; items: FAQItem[] };

export function FAQAccordion({
  groups,
  className,
  compact = false,
}: {
  groups: FAQGroup[];
  className?: string;
  compact?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<string>("0-0");

  return (
    <div className={cn("mx-auto max-w-3xl", className)}>
      {groups.map((group, gi) => (
        <div key={gi}>
          {group.category && (
            <Reveal>
              <div
                className={cn(
                  "font-mono font-bold uppercase tracking-[0.16em] text-accent first:mt-0",
                  compact ? "mb-2 mt-5 text-[10px]" : "mb-4 mt-10 text-[11px]",
                )}
              >
                {group.category}
              </div>
            </Reveal>
          )}
          {group.items.map((item, ii) => {
            const key = `${gi}-${ii}`;
            const isOpen = openIndex === key;
            return (
              <Reveal key={key} delay={compact ? ii * 0.02 : ii * 0.04}>
                <div
                  className={cn(
                    "overflow-hidden border transition-all duration-300",
                    compact ? "mb-2 rounded-xl" : "mb-3 rounded-2xl",
                    isOpen
                      ? "border-accent/30 bg-white shadow-[0_8px_32px_rgba(242,169,60,0.08)]"
                      : "border-line/70 bg-white/80 hover:border-line hover:bg-white",
                  )}
                >
                  <button
                    type="button"
                    className={cn(
                      "flex w-full cursor-pointer items-center justify-between text-left",
                      compact ? "gap-3 px-4 py-3" : "gap-4 px-6 py-5",
                    )}
                    onClick={() => setOpenIndex(isOpen ? "" : key)}
                    aria-expanded={isOpen}
                  >
                    <span className={cn("font-display font-bold text-ink", compact ? "text-sm leading-snug" : "text-[16px]")}>
                      {item.question}
                    </span>
                    <span
                      className={cn(
                        "grid flex-none place-items-center transition-all duration-300",
                        compact ? "h-6 w-6 rounded-lg" : "h-8 w-8 rounded-xl",
                        isOpen ? "rotate-45 bg-accent/15 text-accent-deep" : "bg-surface text-muted",
                      )}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        strokeWidth="2.5"
                        className={cn("stroke-current", compact ? "h-3 w-3" : "h-4 w-4")}
                      >
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: compact ? 0.25 : 0.3, ease: [0.2, 0.7, 0.2, 1] }}
                      >
                        <p
                          className={cn(
                            "border-t border-line/60 text-muted",
                            compact ? "px-4 pb-3 pt-2.5 text-[13px] leading-relaxed" : "px-6 pb-5 pt-4 text-[15px] leading-relaxed",
                          )}
                        >
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      ))}
    </div>
  );
}
