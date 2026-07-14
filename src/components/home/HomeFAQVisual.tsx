"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { PAGE_HERO_IMAGES } from "@/lib/page-hero-images";

export function HomeFAQVisual() {
  const reduce = useReducedMotion();
  const img = PAGE_HERO_IMAGES.faq;

  return (
    <motion.div
      className="relative overflow-hidden rounded-3xl border border-line shadow-[0_20px_48px_rgba(11,21,36,0.08)] lg:sticky lg:top-28"
      initial={reduce ? false : { opacity: 0, x: 20 }}
      whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
    >
      <Image
        src={img.src}
        alt={img.alt}
        width={640}
        height={520}
        sizes="(max-width: 1024px) 100vw, 480px"
        className="aspect-[4/5] h-auto w-full object-cover lg:aspect-[3/4]"
      />
    </motion.div>
  );
}
