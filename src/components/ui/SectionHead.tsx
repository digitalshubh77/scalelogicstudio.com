import { cn } from "@/lib/utils";
import { Eyebrow } from "./Eyebrow";

export function SectionHead({
  eyebrow,
  title,
  description,
  center = false,
  lightEyebrow = false,
  dark = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
  lightEyebrow?: boolean;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-8 max-w-2xl",
        center && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && <Eyebrow light={lightEyebrow}>{eyebrow}</Eyebrow>}
      <h2
        className={cn(
          "text-[clamp(1.75rem,3.5vw,2.625rem)] font-extrabold tracking-tight",
          dark ? "text-white" : "text-ink"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-lg leading-relaxed",
            dark ? "text-white/70" : "text-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
