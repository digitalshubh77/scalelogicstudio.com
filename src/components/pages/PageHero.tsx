"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { WHATSAPP_URL, TRUST_ITEMS, BRAND_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
  showButtons?: boolean;
  trustItems?: string[];
  aside?: React.ReactNode;
  image?: { src: string; alt: string };
  imagePriority?: boolean;
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.65, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function PageHero({
  eyebrow,
  title,
  subtitle,
  showButtons = true,
  trustItems,
  aside,
  image,
  imagePriority = false,
}: PageHeroProps) {
  const reduce = useReducedMotion();
  const hasVisual = Boolean(image || aside);

  return (
    <section className="page-hero relative overflow-hidden bg-ink pb-14 pt-10 md:pb-20 md:pt-14">
      {image && (
        <>
          <Image
            src={image.src}
            alt=""
            fill
            priority={imagePriority}
            sizes="100vw"
            className="object-cover object-center opacity-35"
            aria-hidden
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b1524]/95 via-[#0b1524]/88 to-[#0b1524]/72" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1524] via-transparent to-[#0b1524]/40" />
        </>
      )}
      {!image && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(900px 500px at 80% 16%, rgba(242,169,60,0.16), transparent 60%), radial-gradient(700px 600px at 6% 90%, rgba(52,199,181,0.1), transparent 60%)",
          }}
        />
      )}

      <div className="hero-top-beam absolute inset-x-0 top-0 z-[2]" />

      <Container
        className={cn(
          "relative z-[2]",
          hasVisual ? "grid items-start gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-16" : "max-w-3xl",
        )}
      >
        <motion.div
          initial={reduce ? false : "hidden"}
          animate={reduce ? undefined : "visible"}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}
        >
          <motion.span
            custom={0}
            variants={fadeUp}
            className="hero-eyebrow hero-eyebrow-glow mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em]"
          >
            <motion.span
              className="h-1.5 w-1.5 rounded-full bg-signal"
              animate={reduce ? undefined : { scale: [1, 1.35, 1], opacity: [1, 0.65, 1] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            />
            {eyebrow}
          </motion.span>

          <motion.h1
            custom={1}
            variants={fadeUp}
            className="hero-title text-[clamp(1.75rem,4.5vw,3.25rem)] font-black leading-[1.08] tracking-[-0.03em]"
          >
            {title}
          </motion.h1>

          <motion.p custom={2} variants={fadeUp} className="hero-subtitle mt-5 max-w-xl text-base leading-relaxed md:text-lg">
            {subtitle}
          </motion.p>

          {showButtons && (
            <motion.div custom={3} variants={fadeUp} className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <motion.div whileHover={reduce ? undefined : { scale: 1.03 }} whileTap={reduce ? undefined : { scale: 0.98 }}>
                <Button href="/book-a-call" size="lg" className="w-full sm:w-auto">
                  Book a Free Call →
                </Button>
              </motion.div>
              <motion.div whileHover={reduce ? undefined : { x: 3 }}>
                <Link
                  href={WHATSAPP_URL}
                  className="hero-ghost-link inline-flex w-full items-center justify-center rounded-xl px-5 py-3.5 text-sm font-semibold sm:w-auto"
                >
                  Chat on WhatsApp
                </Link>
              </motion.div>
            </motion.div>
          )}

          {trustItems && (
            <motion.div custom={4} variants={fadeUp} className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {trustItems.map((item) => (
                <span key={item} className="flex items-center gap-2 text-sm text-white/75">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-signal/20 text-[10px] font-bold text-signal">
                    ✓
                  </span>
                  {item}
                </span>
              ))}
            </motion.div>
          )}
        </motion.div>

        {aside && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24, scale: 0.96 }}
            animate={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            {aside}
          </motion.div>
        )}

        {image && !aside && (
          <motion.div
            className="relative mx-auto w-full max-w-lg lg:max-w-none"
            initial={reduce ? false : { opacity: 0, x: 24, scale: 0.95 }}
            animate={reduce ? undefined : { opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="page-hero-image-frame group relative overflow-hidden rounded-3xl border border-white/15 shadow-[0_32px_64px_rgba(0,0,0,0.45)]">
              <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#0b1524]/50 via-transparent to-transparent opacity-80" />
              <Image
                src={image.src}
                alt={image.alt}
                width={720}
                height={480}
                priority={imagePriority}
                sizes="(max-width: 1024px) 92vw, 520px"
                className="aspect-[4/3] h-auto w-full object-cover transition duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute bottom-4 left-4 z-[2] rounded-xl border border-white/15 bg-[#0b1524]/75 px-3 py-2 backdrop-blur-md">
                <p className="font-mono text-[9px] uppercase tracking-wider text-white/50">{BRAND_NAME}</p>
                <p className="font-display text-sm font-bold text-white">Solar growth studio</p>
              </div>
            </div>
          </motion.div>
        )}
      </Container>

      <div className="hero-bottom-fade absolute inset-x-0 bottom-0 z-[2]" />
    </section>
  );
}

export function PageFinalCTA({
  eyebrow = "Ready?",
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description: string;
}) {
  const reduce = useReducedMotion();

  return (
    <section className="cta-dark relative overflow-hidden bg-ink py-16 md:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_400px_at_50%_0%,rgba(242,169,60,0.18),transparent_60%)]" />
      <Container className="relative z-[1] text-center">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="hero-eyebrow hero-eyebrow-glow mb-4 inline-flex rounded-full px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
            {eyebrow}
          </span>
          <h2 className="mx-auto max-w-3xl font-display text-[clamp(1.5rem,3.5vw,2.75rem)] font-extrabold leading-tight text-white">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/72 md:text-lg">{description}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/book-a-call" size="lg">
              Book a Free Call
            </Button>
            <Link
              href={WHATSAPP_URL}
              className="hero-ghost-link inline-flex items-center justify-center rounded-xl px-5 py-3.5 text-sm font-semibold"
            >
              Chat on WhatsApp
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 font-mono text-xs text-white/65">
            {TRUST_ITEMS.map((item) => (
              <span key={item} className="flex items-center gap-2">
                <span className="text-signal">✓</span> {item}
              </span>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
