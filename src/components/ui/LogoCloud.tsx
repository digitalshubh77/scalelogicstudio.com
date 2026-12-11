import { cn } from "@/lib/utils";

const platforms = ["Meta", "Instagram", "WhatsApp", "Google Ads", "LinkedIn"];

export function LogoCloud({ title, className }: { title: string; className?: string }) {
  return (
    <p className={cn("flex flex-wrap items-baseline gap-x-5 gap-y-1 text-[15px]", className)}>
      <span className="w-full text-muted">{title}</span>
      {platforms.map((name) => (
        <span key={name} className="font-semibold text-ink">
          {name}
        </span>
      ))}
    </p>
  );
}
