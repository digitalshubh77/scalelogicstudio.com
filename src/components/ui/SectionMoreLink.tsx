import Link from "next/link";
import { ArrowIcon } from "./Icons";
import { cn } from "@/lib/utils";

export function SectionMoreLink({
  href,
  label,
  className = "mt-8",
}: {
  href: string;
  label: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 py-1 font-semibold text-accent transition-colors hover:text-accent-deep [.section-dark_&]:text-white [.section-dark_&]:hover:text-accent-light",
        className,
      )}
    >
      {label}
      <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
    </Link>
  );
}
