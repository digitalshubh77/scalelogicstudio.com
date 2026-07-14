import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type SectionMoreLinkProps = {
  href: string;
  label?: string;
  className?: string;
  variant?: "light" | "dark";
};

export function SectionMoreLink({
  href,
  label = "Read full page →",
  className,
  variant = "light",
}: SectionMoreLinkProps) {
  if (variant === "dark") {
    return (
      <Link
        href={href}
        className={cn(
          "mt-8 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-5 py-3 text-sm font-semibold text-white transition hover:border-accent/40 hover:bg-accent/15 hover:text-accent",
          className,
        )}
      >
        {label}
      </Link>
    );
  }

  return (
    <Button href={href} variant="ghost" className={cn("mt-8", className)}>
      {label}
    </Button>
  );
}
