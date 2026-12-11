import { CheckIcon, CrossIcon } from "./Icons";
import { cn } from "@/lib/utils";

type ChecklistItem = { title: string; description?: string };

export function Checklist({
  items,
  negative = false,
  className,
}: {
  items: ChecklistItem[];
  negative?: boolean;
  className?: string;
}) {
  const Icon = negative ? CrossIcon : CheckIcon;
  return (
    <ul className={cn("divide-y divide-line border-y border-line", className)}>
      {items.map((item) => (
        <li key={item.title} className="flex gap-4 py-4">
          <Icon className={cn("mt-0.5 h-5 w-5 flex-none", negative ? "text-danger" : "text-accent")} />
          <div>
            <p className="font-semibold text-ink">{item.title}</p>
            {item.description && <p className="mt-0.5 text-muted">{item.description}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
