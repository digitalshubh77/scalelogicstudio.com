import Image from "next/image";
import { PAGE_HERO_IMAGES } from "@/lib/page-hero-images";

export function AboutStandardsVisual() {
  const img = PAGE_HERO_IMAGES.standards;

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes="(max-width: 1023px) 100vw, 560px"
          className="object-cover"
        />
      </div>
      <p className="mt-6 font-display text-xl font-bold text-ink">We&apos;d rather turn work away than break a standard.</p>
      <p className="mt-2 leading-relaxed text-muted">
        If your area is taken, your budget isn&apos;t right, or we can&apos;t deliver booked visits, we&apos;ll say so
        upfront.
      </p>
    </div>
  );
}
