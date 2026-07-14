"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type FAQItem = {
  question: string;
  answer: string;
};

type FAQProps = {
  items: FAQItem[];
  categories?: { label: string; startIndex: number }[];
};

export function FAQ({ items, categories }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-[820px]">
      {categories
        ? categories.map((cat) => (
            <div key={cat.label}>
              <Reveal>
                <div className="mb-3.5 mt-[34px] font-mono text-xs font-bold uppercase tracking-[0.14em] text-accent first:mt-0">
                  {cat.label}
                </div>
              </Reveal>
              {items.slice(cat.startIndex, categories.find((c) => c.startIndex > cat.startIndex)?.startIndex ?? items.length).map((item, i) => {
                const idx = cat.startIndex + i;
                return (
                  <FAQAccordion
                    key={item.question}
                    item={item}
                    isOpen={openIndex === idx}
                    onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
                  />
                );
              })}
            </div>
          ))
        : items.map((item, idx) => (
            <FAQAccordion
              key={item.question}
              item={item}
              isOpen={openIndex === idx}
              onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
            />
          ))}
    </div>
  );
}

function FAQAccordion({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <Reveal>
      <div
        className={cn(
          "mb-3.5 overflow-hidden rounded-[13px] border bg-card transition-colors",
          isOpen ? "border-accent" : "border-line"
        )}
      >
        <button
          type="button"
          onClick={onToggle}
          className="flex w-full cursor-pointer items-center justify-between gap-4 p-[22px] text-left font-display text-[17px] font-bold text-ink"
        >
          {item.question}
          <span className="relative h-6 w-6 flex-none">
            <span className="absolute left-1 right-1 top-[11px] h-0.5 rounded-sm bg-accent-deep" />
            <motion.span
              className="absolute bottom-1 left-[11px] top-1 w-0.5 rounded-sm bg-accent-deep"
              animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }}
              transition={{ duration: 0.25 }}
            />
          </span>
        </button>
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <p className="px-6 pb-[22px] text-[15.5px] text-muted">{item.answer}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}
