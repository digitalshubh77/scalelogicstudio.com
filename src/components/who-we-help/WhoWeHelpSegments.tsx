"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export type WhoSegment = {
  id: string;
  tag: string;
  title: string;
  description: string;
  problem: string;
  help: string;
  image: { src: string; alt: string };
};

function SegmentImage({ segment }: { segment: WhoSegment }) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_16px_40px_rgba(11,21,36,0.08)]">
      <Image
        src={segment.image.src}
        alt={segment.image.alt}
        fill
        sizes="(max-width: 1024px) 100vw, 520px"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <p className="font-display text-sm font-bold text-white">{segment.tag}</p>
      </div>
    </div>
  );
}

export function WhoWeHelpSegments({ segments }: { segments: WhoSegment[] }) {
  const [active, setActive] = useState(segments[0]?.id ?? "");

  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-2 border-b border-line/70 pb-4">
        {segments.map((segment) => (
          <a
            key={segment.id}
            href={`#${segment.id}`}
            onClick={() => setActive(segment.id)}
            className={cn(
              "rounded-full border px-4 py-2 font-display text-sm font-semibold transition",
              active === segment.id
                ? "border-accent/40 bg-accent/10 text-accent-deep"
                : "border-line/70 bg-white text-muted hover:border-line hover:text-ink",
            )}
          >
            {segment.tag}
          </a>
        ))}
      </div>

      <div className="divide-y divide-line/70">
        {segments.map((segment, i) => (
          <article
            key={segment.id}
            id={segment.id}
            className="scroll-mt-28 grid items-center gap-8 py-10 md:py-12 lg:grid-cols-2 lg:gap-12"
          >
            <Reveal className={cn(i % 2 === 1 && "lg:order-2")}>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-accent-deep">{segment.tag}</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-ink md:text-[1.65rem]">{segment.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-muted">{segment.description}</p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-red-500/80">The problem</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{segment.problem}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-signal">How we help</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{segment.help}</p>
                </div>
              </div>

              <Button href="/book-a-call" className="mt-6">
                Check If Your Area Is Open →
              </Button>
            </Reveal>

            <div className={cn(i % 2 === 1 && "lg:order-1")}>
              <SegmentImage segment={segment} />
            </div>
          </article>
        ))}
      </div>

      <Reveal>
        <div className="mt-4 rounded-xl border border-line/60 bg-surface/50 px-5 py-4">
          <p className="text-sm leading-relaxed text-muted">
            <strong className="font-semibold text-ink">Note:</strong> Meta works best for small and medium commercial (factory, warehouse, society, showroom owners). For utility-scale, it supports a multi-channel approach — and we&apos;ll tell you that honestly.
          </p>
          <Link href="/contact" className="mt-3 inline-block text-sm font-semibold text-accent-deep hover:text-accent">
            Not sure which fits you? Contact us →
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
