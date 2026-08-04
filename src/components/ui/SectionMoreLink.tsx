import Link from "next/link";
import { cn } from "@/lib/utils";

type SectionMoreLinkProps = {
  href: string;
  label?: string;
  className?: string;
  variant?: "light" | "dark";
};

function stripArrow(label: string) {
  return label.replace(/\s*→\s*$/, "").trim();
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function SectionMoreLink({
  href,
  label = "Read full page →",
  className,
  variant = "light",
}: SectionMoreLinkProps) {
  const text = stripArrow(label);

  return (
    <Link
      href={href}
      className={cn(
        "mt-8",
        variant === "dark" ? "link-more-3d-dark" : "link-more-3d",
        className,
      )}
    >
      <span className="link-more-3d-icon">
        <ArrowIcon />
      </span>
      {text}
    </Link>
  );
}
