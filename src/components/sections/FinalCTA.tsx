"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { TRUST_ITEMS } from "@/lib/constants";

type FinalCTAProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  subDescription?: string;
  primaryLabel?: string;
};

export function FinalCTA({
  eyebrow = "Ready to start?",
  title,
  description,
  subDescription,
  primaryLabel = "Book a Free Call",
}: FinalCTAProps) {
  return (
    <section id="book-a-call" className="scroll-mt-20 bg-surface py-10 md:py-12">
      <Container>
        <motion.div
          className="cta-dark relative overflow-hidden rounded-2xl px-6 py-10 text-center md:px-10 md:py-12"
          style={{
            background: "linear-gradient(145deg, #0b1524 0%, #101e32 50%, #0b1524 100%)",
            boxShadow: "0 20px 60px rgba(11,21,36,0.35), inset 0 1px 0 rgba(255,255,255,0.08)",
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_0%,rgba(242,169,60,0.15),transparent_65%)]" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

          <div className="relative z-[1]">
            <span
              className="mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em]"
              style={{ border: "1px solid rgba(242,169,60,0.35)", background: "rgba(242,169,60,0.12)", color: "#ffc76b" }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {eyebrow}
            </span>

            <h2
              className="mx-auto mb-4 max-w-2xl font-display text-[clamp(1.4rem,3.2vw,2.1rem)] font-extrabold leading-tight"
              style={{ color: "#ffffff" }}
            >
              {title}
            </h2>

            {description && (
              <p className="mx-auto mb-2 max-w-xl text-base" style={{ color: "rgba(255,255,255,0.78)" }}>
                {description}
              </p>
            )}
            {subDescription && (
              <p className="mx-auto max-w-lg text-sm" style={{ color: "rgba(255,255,255,0.58)" }}>
                {subDescription}
              </p>
            )}

            <div className="mt-7">
              <Button href="/book-a-call" size="lg" className="min-w-[200px]">
                {primaryLabel} →
              </Button>
            </div>

            <div
              className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2 pt-5"
              style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
            >
              {TRUST_ITEMS.map((item) => (
                <span key={item} className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.72)" }}>
                  <span
                    className="grid h-5 w-5 place-items-center rounded-full text-[10px] font-bold"
                    style={{ background: "rgba(52,199,181,0.18)", color: "#34c7b5" }}
                  >
                    ✓
                  </span>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
