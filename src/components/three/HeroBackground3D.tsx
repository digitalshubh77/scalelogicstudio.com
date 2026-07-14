"use client";

import dynamic from "next/dynamic";

const HeroBackground3DInner = dynamic(
  () => import("./HeroBackground3DInner").then((m) => m.HeroBackground3DInner),
  { ssr: false }
);

export function HeroBackground3D() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[1] h-full w-full opacity-70 mix-blend-screen md:opacity-80">
      <HeroBackground3DInner />
    </div>
  );
}
