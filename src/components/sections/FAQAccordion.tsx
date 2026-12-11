"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PlusIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

type FAQItem = { question: string; answer: string };
type FAQGroup = { category?: string; items: FAQItem[] };

export function FAQAccordion({ groups, className }: { groups: FAQGroup[]; className?: string }) {
  const [openIndex, setOpenIndex] = useState<string>("0-0");

  return (
    <div className={cn("space-y-12", className)}>
      {groups.map((group, gi) => (
        <div key={gi}>
          {group.category && <h3 className="mb-4 text-xl font-bold">{group.category}</h3>}
          <div className="divide-y divide-line border-y border-line">
            {group.items.map((item, ii) => {
              const key = `${gi}-${ii}`;
              const isOpen = openIndex === key;
              return (
                <div key={key}>
                  <button
                    type="button"
                    className="group flex w-full items-center justify-between gap-6 py-5 text-left"
                    onClick={() => setOpenIndex(isOpen ? "" : key)}
                    aria-expanded={isOpen}
                  >
                    <span className="text-lg font-semibold leading-snug text-ink group-hover:text-accent">
                      {item.question}
                    </span>
                    <PlusIcon
                      className={cn(
                        "h-5 w-5 flex-none text-accent transition-transform duration-200",
                        isOpen && "rotate-45",
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="overflow-hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
                      >
                        <p className="max-w-[62ch] pb-6 pr-10 leading-relaxed text-muted">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
