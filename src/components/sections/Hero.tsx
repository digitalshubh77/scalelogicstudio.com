"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { staggerContainer, scaleIn } from "@/lib/animations";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { HeroBackground } from "@/components/sections/HeroBackground";
import { HeroBookingCard } from "@/components/home/HeroBookingCard";
import { LogoCloudDark } from "@/components/ui/LogoCloud";
import { HomeTrustStrip } from "@/components/home/HomeTrustStrip";

type HeroProps = {
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
  showPanel?: boolean;
  show3D?: boolean;
  trustItems?: string[];
};

const itemSpring = {
  hidden: { opacity: 0, y: 32, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const trustSpring = {
  hidden: { opacity: 0, scale: 0.85, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { delay: 0.55 + i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function Hero({
  eyebrow,
  title,
  subtitle,
  showPanel = false,
  trustItems,
}: HeroProps) {
  const reduce = useReducedMotion();

  return (
    <section className="hero-dark hero-section hero-section--dm relative overflow-hidden pb-10 pt-6 md:pb-12 md:pt-8">
      <HeroBackground />

      <div className="hero-noise pointer-events-none absolute inset-0 z-[1]" />
      <div className="hero-scrim-left pointer-events-none absolute inset-0 z-[1]" />
      <div className="hero-scrim-glow pointer-events-none absolute inset-0 z-[1]" />
      <div className="hero-dm-light-panel pointer-events-none absolute inset-y-0 right-0 z-[1] hidden w-[52%] lg:block" />

      <div className="hero-top-beam absolute inset-x-0 top-0 z-[2]" />

      <Container className="relative z-[2]">
        <motion.div
          className="grid min-w-0 items-center gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16"
          initial={reduce ? false : "hidden"}
          animate={reduce ? undefined : "visible"}
          variants={staggerContainer}
        >
          <motion.div
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.11, delayChildren: 0.08 } },
            }}
          >
            <motion.span
              className="hero-eyebrow hero-eyebrow-glow mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em]"
              variants={itemSpring}
            >
              <motion.span
                className="h-1.5 w-1.5 rounded-full bg-signal"
                animate={reduce ? undefined : { scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              {eyebrow}
            </motion.span>

            <motion.h1
              className="hero-title text-[clamp(1.5rem,5vw,3.1rem)] font-black leading-[1.1] tracking-[-0.03em]"
              variants={itemSpring}
            >
              {title}
            </motion.h1>

            <motion.p
              className="hero-subtitle mt-4 max-w-lg text-base leading-relaxed md:text-[17px]"
              variants={itemSpring}
            >
              {subtitle}
            </motion.p>

            <motion.div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center" variants={itemSpring}>
              <motion.div
                className="hero-cta-glow w-full sm:w-auto sm:rounded-2xl"
                whileHover={reduce ? undefined : { scale: 1.04 }}
                whileTap={reduce ? undefined : { scale: 0.98 }}
              >
                <Button href="#hero-book-call" size="lg" className="w-full justify-center sm:w-auto">
                  Get Free Strategy Call →
                </Button>
              </motion.div>
              <Link
                href="/how-it-works"
                className="hero-ghost-link inline-flex w-full items-center justify-center gap-1 rounded-xl px-4 py-3 text-sm font-semibold sm:w-auto sm:justify-start"
              >
                See how it works →
              </Link>
            </motion.div>

            {trustItems && (
              <motion.div className="mt-6 flex flex-wrap gap-2" variants={itemSpring}>
                {trustItems.map((item, i) => (
                  <motion.span
                    key={item}
                    custom={i}
                    initial={reduce ? false : "hidden"}
                    animate={reduce ? undefined : "visible"}
                    variants={trustSpring}
                    whileHover={reduce ? undefined : { y: -3 }}
                    className="hero-trust-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium"
                  >
                    <span className="text-signal">✓</span>
                    {item}
                  </motion.span>
                ))}
              </motion.div>
            )}

            <LogoCloudDark title="Platforms we advertise on" />
          </motion.div>

          {showPanel && (
            <motion.div className="relative w-full min-w-0" variants={scaleIn}>
              <HeroBookingCard />
            </motion.div>
          )}
        </motion.div>

        <HomeTrustStrip />
      </Container>

      <div className="hero-bottom-fade absolute inset-x-0 bottom-0 z-[2]" />
    </section>
  );
}
