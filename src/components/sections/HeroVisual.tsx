"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CampaignDashboardVisual } from "@/components/sections/CampaignDashboardVisual";

export function HeroVisual() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 28, scale: 0.96 }}
      animate={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
    >
      <CampaignDashboardVisual chartIdSuffix="hero" autoPlay glow />
    </motion.div>
  );
}
