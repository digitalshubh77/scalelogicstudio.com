import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

type ChecklistItem = {
  title: string;
  description: string;
  icon?: string;
  negative?: boolean;
};

export function Checklist({
  items,
  className,
}: {
  items: ChecklistItem[];
  className?: string;
}) {
  return (
    <div className={cn("checklist-premium divide-y divide-line/50 p-2", className)}>
      {items.map((item, i) => (
        <Reveal key={item.title} delay={i * 0.05}>
          <div className="checklist-premium-item flex items-start gap-4 px-5 py-5 md:px-6">
            <span
              className={cn(
                "grid h-9 w-9 flex-none place-items-center rounded-xl text-sm font-bold",
                item.negative
                  ? "bg-red-50 text-red-500 ring-1 ring-red-100"
                  : "checklist-premium-badge",
              )}
            >
              {item.icon ?? (item.negative ? "✕" : "✓")}
            </span>
            <div>
              <b className="block font-display text-base font-bold text-ink">
                {item.title}
              </b>
              <span className="mt-0.5 block text-[15px] leading-relaxed text-muted">
                {item.description}
              </span>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
