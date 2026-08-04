"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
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
          className="cta-panel-3d cta-dark relative px-6 py-10 text-center md:px-10 md:py-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

          <div className="relative z-[1]">
            <Eyebrow light className="mb-4">{eyebrow}</Eyebrow>

            <h2 className="mx-auto mb-4 max-w-2xl font-display text-[clamp(1.4rem,3.2vw,2.1rem)] font-extrabold leading-tight text-white">
              {title}
            </h2>

            {description && (
              <p className="mx-auto mb-2 max-w-xl text-base text-white/75">
                {description}
              </p>
            )}
            {subDescription && (
              <p className="mx-auto max-w-lg text-sm text-white/55">
                {subDescription}
              </p>
            )}

            <div className="mt-7">
              <Button href="/book-a-call" size="lg" className="min-w-[200px]">
                {primaryLabel} →
              </Button>
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-3 border-t border-white/10 pt-5">
              {TRUST_ITEMS.map((item) => (
                <span key={item} className="cta-trust-pill">
                  <span className="cta-trust-pill-icon">✓</span>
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
