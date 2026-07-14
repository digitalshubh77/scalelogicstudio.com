import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  light = false,
  className,
}: {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "mb-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em]",
        light
          ? "border border-accent/25 bg-accent/10 text-accent"
          : "border border-accent-deep/15 bg-accent/8 text-accent-deep",
        className
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          light ? "bg-accent" : "bg-accent-deep"
        )}
      />
      {children}
    </span>
  );
}
