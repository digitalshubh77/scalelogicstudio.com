"use client";

import { HeroBackground3D } from "@/components/three/HeroBackground3D";
import { HeroAmbientEffects } from "@/components/sections/HeroAmbientEffects";

export function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
      {/* Animated gradient mesh */}
      <div className="hero-bg-mesh absolute inset-0" />
      <div className="hero-bg-mesh hero-bg-mesh--alt absolute inset-0" />

      {/* 3D particle network */}
      <HeroBackground3D />

      {/* Orbs, grid, particles, beams */}
      <HeroAmbientEffects />

      {/* Rotating decorative rings */}
      <div className="hero-orbit hero-orbit--1" />
      <div className="hero-orbit hero-orbit--2" />
    </div>
  );
}
