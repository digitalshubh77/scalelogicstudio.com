"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionMoreLink } from "@/components/ui/SectionMoreLink";
import { HOME_TRUST_POINTS } from "@/lib/constants";
import { INDUSTRIES } from "@/lib/industries";
import { cn } from "@/lib/utils";

const ROTATE_MS = 4200;

export function Hero() {
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const running = !reduce && !paused && !hovering && inView;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % INDUSTRIES.length), ROTATE_MS);
    return () => clearTimeout(timer);
  }, [active, running]);

  return (
    <>
      <section className="relative overflow-hidden">
        <Container className="relative z-10 flex items-center pb-9 pt-10 sm:pt-14 lg:min-h-[clamp(560px,calc(100svh-150px),720px)] lg:py-16">
          <div className="lg:w-[43%]">
            <h1 className="text-[clamp(2.375rem,4.1vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.03em]">
              <span className="sr-only">
                Meta ads that bring you bookings, orders and visits, for solar, real estate, e-commerce, travel and more
              </span>
              <span aria-hidden className="hero-rise block">
                Meta ads that bring you
                {/* pb/-mb leaves room for descenders inside the mask */}
                <span className="relative -mb-[0.2em] block h-[1.26em] overflow-hidden whitespace-nowrap text-accent">
                  <AnimatePresence initial={false}>
                    <motion.span
                      key={active}
                      className="absolute left-0 top-0 block"
                      initial={reduce ? false : { y: "110%" }}
                      animate={{ y: 0 }}
                      exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { y: "-110%" }}
                      transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
                    >
                      {INDUSTRIES[active].outcome}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </span>
            </h1>
            <p className="hero-rise mt-6 max-w-[29rem] text-lg leading-relaxed [animation-delay:90ms]">
              We plan, run and improve Meta ads for solar, real estate, e-commerce, travel and service businesses. We
              report on customers who turn up, not on likes.
            </p>
            <div className="hero-rise mt-8 flex flex-col gap-x-7 gap-y-4 [animation-delay:180ms] sm:flex-row sm:items-center">
              <Button bookCall size="lg">
                Get a free strategy call
              </Button>
              <SectionMoreLink href="/how-it-works" label="See how it works" className="" />
            </div>
          </div>
        </Container>

        {/* Slanted industry panels, cut at the angle of the logo's "A" */}
        <div
          ref={stageRef}
          role="group"
          aria-label="Industries we work with"
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
          onPointerLeave={() => setHovering(false)}
          className="relative -mr-8 ml-11 flex h-[340px] gap-1.5 sm:ml-16 sm:h-[420px] lg:absolute lg:inset-y-0 lg:left-[51%] lg:right-[-62px] lg:mx-0 lg:h-auto lg:gap-2.5"
        >
          {INDUSTRIES.map((item, i) => {
            const isActive = i === active;
            return (
              <button
                key={item.name}
                type="button"
                aria-pressed={isActive}
                aria-label={`${item.name}: ${item.outcome}`}
                onClick={() => {
                  setActive(i);
                  setPaused(true);
                }}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                style={{ flexGrow: isActive ? 1 : 0, animationDelay: `${120 + i * 70}ms` }}
                className="hero-panel relative h-full min-w-0 basis-[30px] overflow-hidden bg-ink transition-[flex-grow] duration-700 ease-[cubic-bezier(0.3,0.7,0.2,1)] focus-visible:rounded-none focus-visible:outline-offset-[-4px] focus-visible:outline-white sm:basis-[52px] xl:basis-[62px]"
              >
                {/* Fixed-width photo: the panel opens like a window instead of stretching it */}
                <span className="hero-unskew absolute inset-y-0 left-1/2 block w-[94vw] lg:w-[max(52vw,620px)]">
                  <Image
                    src={item.image.src}
                    alt=""
                    fill
                    preload={i === 0}
                    style={{ objectPosition: item.focus }}
                    sizes="(max-width: 1023px) 94vw, 52vw"
                    className={cn(
                      "object-cover transition-[scale,opacity] duration-1000",
                      isActive ? "scale-100 opacity-100" : "scale-110 opacity-60",
                    )}
                  />
                </span>

                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ink/90 to-transparent transition-opacity duration-500",
                    isActive ? "opacity-100" : "opacity-70",
                  )}
                />

                {/* Closed: name runs up the slant */}
                <span
                  aria-hidden
                  className={cn(
                    "absolute bottom-5 left-1/2 -translate-x-1/2 rotate-180 whitespace-nowrap text-[15px] font-semibold text-white transition-opacity duration-300 [writing-mode:vertical-rl] sm:text-base",
                    isActive && "opacity-0",
                  )}
                >
                  {item.name}
                </span>

                {/* Open: name and what we bring in */}
                <span
                  aria-hidden
                  className={cn(
                    "absolute bottom-5 left-6 block origin-bottom-left skew-x-[12deg] whitespace-nowrap text-left text-white transition-opacity lg:bottom-8 lg:left-9",
                    isActive ? "opacity-100 delay-300 duration-500" : "opacity-0 duration-150",
                  )}
                >
                  <span className="block font-display text-2xl font-bold lg:text-3xl">{item.name}</span>
                  <span className="mt-0.5 block text-white/85 lg:text-lg">More {item.outcome}</span>
                </span>

                {isActive && running && (
                  <span
                    aria-hidden
                    className="hero-progress absolute inset-x-0 bottom-0 h-1 origin-left bg-accent-light"
                    style={{ animationDuration: `${ROTATE_MS}ms` }}
                  />
                )}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-label={paused ? "Play industry slideshow" : "Pause industry slideshow"}
            className="absolute right-12 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-ink/70 text-white transition-colors hover:bg-ink lg:right-[86px] lg:top-6 motion-reduce:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
              {paused ? <path d="M8 5.5v13l10.5-6.5z" /> : <path d="M7 5.5h3.5v13H7zM13.5 5.5H17v13h-3.5z" />}
            </svg>
          </button>
        </div>
      </section>

      <section aria-label="Why businesses choose us" className="section-dark relative z-10">
        <Container>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 py-6 font-semibold text-white lg:flex lg:justify-between">
            {HOME_TRUST_POINTS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 before:mt-[0.3em] before:h-3.5 before:w-1.5 before:flex-none before:-skew-x-[24deg] before:bg-accent-light"
              >
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
