import { cn } from "@/lib/utils";

/** Inside `.section-dark` the heading and text colours flip automatically. */
export function SectionHead({
  title,
  description,
  center = false,
  className = "mb-10 md:mb-12",
}: {
  title: string;
  description?: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center", className)}>
      <h2 className="text-[clamp(1.75rem,3.4vw,2.625rem)] font-bold">{title}</h2>
      {description && (
        <p className="mt-4 text-lg leading-relaxed text-muted [.section-dark_&]:text-white/70">{description}</p>
      )}
    </div>
  );
}
