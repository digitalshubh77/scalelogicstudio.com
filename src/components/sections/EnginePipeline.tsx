"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";

const stages = [
  { num: "01", title: "Reach", desc: "Reach the right homeowners and businesses  -  before they start searching." },
  { num: "02", title: "Filter", desc: "Remove time-wasters before they ever reach your team." },
  { num: "03", title: "Optimize", desc: "Train Meta to find people who actually book site visits." },
  { num: "04", title: "Respond Fast", desc: "Fast follow-up turns interest into booked visits." },
];

export function EnginePipeline() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stages.map((stage, i) => (
        <Reveal key={stage.num} delay={i * 0.08}>
          <motion.div
            className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm sm:p-7"
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
          >
            <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-accent/10 blur-2xl transition-opacity group-hover:opacity-100 opacity-0" />
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 font-mono text-sm font-bold text-accent ring-1 ring-accent/20">
              {stage.num}
            </div>
            <h3 className="mb-2 text-lg font-bold" style={{ color: "#ffffff" }}>
              {stage.title}
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.78)" }}>
              {stage.desc}
            </p>
          </motion.div>
        </Reveal>
      ))}
    </div>
  );
}
