import { cn } from "@/lib/utils";

/** Open, ruled column: a strong top line instead of a box. */
export function FeatureCard({
  title,
  description,
  icon,
  className,
}: {
  title: string;
  description: string;
  icon?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("h-full border-t-2 border-ink pt-5 [.section-dark_&]:border-white/30", className)}>
      {icon && <div className="mb-4 text-accent">{icon}</div>}
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-2 leading-relaxed text-muted [.section-dark_&]:text-white/70">{description}</p>
    </div>
  );
}
