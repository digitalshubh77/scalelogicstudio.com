"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { useBookCall } from "@/components/book-call/BookCallProvider";

type ButtonVariant = "primary" | "ghost" | "ghost-dark" | "white";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent text-white border-accent hover:bg-accent-deep hover:border-accent-deep",
  ghost: "bg-white text-ink border-[#c6ccd9] hover:border-ink",
  "ghost-dark": "bg-transparent text-white border-white/40 hover:border-white hover:bg-white/10",
  white: "bg-white text-ink border-white hover:bg-accent-soft hover:border-accent-soft",
};

type ButtonProps = {
  href?: string;
  bookCall?: boolean;
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
  type?: "button" | "submit";
  onClick?: () => void;
  size?: "default" | "sm" | "lg";
  disabled?: boolean;
};

const sizes = {
  sm: "min-h-11 px-5 text-[15px]",
  default: "min-h-12 px-6 text-base",
  lg: "min-h-[52px] px-7 text-base",
};

const BOOK_CALL_PATHS = new Set(["/book-a-call", "#book-a-call"]);

export function Button({
  href,
  bookCall = false,
  variant = "primary",
  className,
  children,
  type = "button",
  onClick,
  size = "default",
  disabled = false,
}: ButtonProps) {
  const { open } = useBookCall();
  const base = cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border font-semibold transition-colors duration-150 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60",
    sizes[size],
  );
  const classes = cn(base, variants[variant], className);

  const shouldOpenModal = bookCall || (href ? BOOK_CALL_PATHS.has(href) : false);

  if (shouldOpenModal) {
    return (
      <button
        type="button"
        className={classes}
        onClick={() => {
          onClick?.();
          open();
        }}
      >
        {children}
      </button>
    );
  }

  if (href) {
    if (href.startsWith("http")) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    }
    if (href.startsWith("#")) {
      return (
        <a href={href} className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

/** Plain link/button styled like nav CTA — opens book-call modal */
export function BookCallLink({
  className,
  children,
  onClick,
}: {
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  const { open } = useBookCall();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        onClick?.();
        open();
      }}
    >
      {children}
    </button>
  );
}
