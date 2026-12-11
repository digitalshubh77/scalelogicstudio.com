import Image from "next/image";
import { BRAND_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

/** Scale Logic Studio wordmark. Use `light` on dark backgrounds. */
export function BrandLogo({
  light = false,
  priority = false,
  className = "w-[132px]",
}: {
  light?: boolean;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={light ? "/logo-wordmark-white.png" : "/logo-wordmark.png"}
      alt={BRAND_NAME}
      width={428}
      height={132}
      sizes="160px"
      priority={priority}
      className={cn("h-auto", className)}
    />
  );
}
