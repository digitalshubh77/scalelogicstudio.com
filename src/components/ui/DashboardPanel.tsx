import { cn } from "@/lib/utils";

type OptRow = { icon: string; label: string; desc: string; variant?: "dim" | "win" | "default" };

export function DashboardPanel({
  title = "What we optimise for",
  rows,
  metricLabel,
  metricValue,
  className,
}: {
  title?: string;
  rows: OptRow[];
  metricLabel: string;
  metricValue: string;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-line bg-white shadow-[var(--shadow-panel)]", className)}>
      <p className="border-b border-line px-6 py-4 font-semibold text-ink md:px-7">{title}</p>
      <ul className="divide-y divide-line">
        {rows.map((row) => (
          <li key={row.label} className={cn("flex items-center gap-4 px-6 py-5 md:px-7", row.variant === "win" && "bg-accent-soft")}>
            <span
              className={cn(
                "grid h-10 w-10 flex-none place-items-center rounded-lg text-lg font-bold",
                row.variant === "dim" ? "bg-surface text-muted" : "bg-accent text-white",
              )}
              aria-hidden
            >
              {row.icon}
            </span>
            <div>
              <p className={cn("text-lg font-bold", row.variant === "dim" ? "text-muted line-through" : "text-ink")}>{row.label}</p>
              <p className="text-[15px] text-muted">{row.desc}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 bg-ink px-6 py-4 md:px-7">
        <span className="text-[15px] text-white/70">{metricLabel}</span>
        <span className="font-bold text-white">{metricValue}</span>
      </div>
    </div>
  );
}
