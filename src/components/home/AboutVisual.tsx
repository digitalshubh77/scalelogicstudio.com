"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { PAGE_HERO_IMAGES } from "@/lib/page-hero-images";

export function AboutVisual() {
  const reduce = useReducedMotion();
  const img = PAGE_HERO_IMAGES.about;

  return (
    <motion.div
      className="relative overflow-hidden rounded-3xl border border-line shadow-[0_20px_48px_rgba(11,21,36,0.08)]"
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
    >
      <Image
        src={img.src}
        alt={img.alt}
        width={640}
        height={420}
        sizes="(max-width: 1024px) 100vw, 480px"
        className="aspect-[4/3] h-auto w-full object-cover"
      />
    </motion.div>
  );
}
