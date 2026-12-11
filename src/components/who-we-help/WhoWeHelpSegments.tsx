import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionMoreLink } from "@/components/ui/SectionMoreLink";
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

export function WhoWeHelpSegments({ segments }: { segments: WhoSegment[] }) {
  return (
    <div>
      <nav aria-label="Business types" className="flex flex-wrap gap-2.5">
        {segments.map((segment) => (
          <a
            key={segment.id}
            href={`#${segment.id}`}
            className="inline-flex min-h-11 items-center rounded-lg border border-[#c6ccd9] px-4 font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            {segment.tag}
          </a>
        ))}
      </nav>

      <div className="mt-6">
        {segments.map((segment, i) => (
          <article
            key={segment.id}
            id={segment.id}
            className="grid scroll-mt-16 items-center gap-10 py-12 md:py-16 lg:grid-cols-2 lg:gap-20"
          >
            <div className={cn("relative aspect-[4/3] overflow-hidden rounded-lg", i % 2 === 0 && "lg:order-2")}>
              <Image
                src={segment.image.src}
                alt={segment.image.alt}
                fill
                sizes="(max-width: 1023px) 100vw, 560px"
                className="object-cover"
              />
            </div>

            <Reveal>
              <p className="font-semibold text-accent">{segment.tag}</p>
              <h3 className="mt-2 text-[clamp(1.5rem,2.6vw,2rem)] font-bold">{segment.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-text">{segment.description}</p>

              <div className="mt-7 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
                <div>
                  <p className="font-semibold text-ink">The problem</p>
                  <p className="mt-1.5 leading-relaxed text-muted">{segment.problem}</p>
                </div>
                <div>
                  <p className="font-semibold text-ink">How we help</p>
                  <p className="mt-1.5 leading-relaxed text-muted">{segment.help}</p>
                </div>
              </div>

              <Button href="/book-a-call" className="mt-8">
                Check if your area is open
              </Button>
            </Reveal>
          </article>
        ))}
      </div>

      <div className="mt-6 rounded-xl bg-surface p-7 md:p-9">
        <p className="max-w-3xl text-lg leading-relaxed text-text">
          <strong className="font-semibold text-ink">Is Meta right for commercial solar?</strong>{" "}
          It works best for small and medium sites: factory, warehouse, society and showroom owners. For utility-scale, it supports a
          multi-channel approach, and we&apos;ll tell you that honestly.
        </p>
        <SectionMoreLink href="/contact" label="Not sure which fits you? Contact us" className="mt-4" />
      </div>
    </div>
  );
}
