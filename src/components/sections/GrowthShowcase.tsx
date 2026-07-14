"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { LogoCloud } from "@/components/ui/LogoCloud";
import { CampaignDashboardVisual } from "@/components/sections/CampaignDashboardVisual";

const showcaseStats = [
  { label: "Booked visits", value: "Tracked", accent: "text-signal" },
  { label: "Cost / visit", value: "On call", accent: "text-accent-deep" },
  { label: "Show-up rate", value: "Measured", accent: "text-ink" },
];

const showcaseChips = [
  { label: "Solar only", dotClass: "bg-signal", position: "tl" as const },
  { label: "Live reporting", dotClass: "bg-accent", position: "br" as const },
];

export function GrowthShowcase() {
  const reduce = useReducedMotion();

  return (
    <section className="section-white section-padding overflow-hidden">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          <motion.div
            className="order-2 lg:order-1"
            initial={reduce ? false : { opacity: 0, x: -40 }}
            whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <CampaignDashboardVisual
              chartIdSuffix="showcase"
              glow={false}
              panelTitle="Booked site visits"
              footnote="Week over week"
              stats={showcaseStats}
              chips={showcaseChips}
              className="sm:max-w-[520px]"
            />
          </motion.div>

          <motion.div
            className="order-1 lg:order-2"
            initial={reduce ? false : { opacity: 0, x: 40 }}
            whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mb-4 font-display text-lg font-bold text-ink md:text-xl">
              How we{" "}
              <span className="relative inline-block">
                work
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  viewBox="0 0 80 8"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <motion.path
                    d="M2 6 C20 2, 40 2, 78 4"
                    stroke="#9aa6b6"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                  />
                </svg>
              </span>
            </p>

            <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-extrabold leading-[1.12] tracking-tight text-ink">
              We Measure the Growth That Matters
            </h2>

            <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-muted md:text-[17px]">
              Form fills go up and stay flat. Booked site visits are what actually grow your installs.
              That&apos;s the only line we care about  -  your cost per booked visit, trending the right way.
            </p>

            <motion.div
              className="mt-7 flex flex-wrap gap-3"
              initial={reduce ? false : "hidden"}
              whileInView={reduce ? undefined : "visible"}
              viewport={{ once: true }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
              }}
            >
              {[
                { label: "Cost per visit", value: "Live tracked" },
                { label: "Form fills", value: "Filtered out" },
                { label: "Booked visits", value: "What we grow" },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="rounded-2xl border border-line/80 bg-surface px-4 py-3"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted">{item.label}</p>
                  <p className="mt-0.5 font-display text-sm font-bold text-ink">{item.value}</p>
                </motion.div>
              ))}
            </motion.div>

            <LogoCloud title="Trusted ad platforms" />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
