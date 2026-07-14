"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { useBookCall } from "@/components/book-call/BookCallProvider";

type ButtonVariant = "primary" | "ghost" | "ghost-dark" | "white";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-br from-accent via-accent to-accent-deep text-ink shadow-[0_4px_14px_rgba(242,169,60,0.4)] hover:shadow-[0_8px_28px_rgba(242,169,60,0.45)] hover:-translate-y-0.5 border-transparent active:translate-y-0",
  ghost:
    "bg-white/80 text-ink border-line/80 shadow-sm hover:border-ink/20 hover:bg-white hover:shadow-md hover:-translate-y-0.5 backdrop-blur-sm",
  "ghost-dark":
    "bg-white/5 text-white border-white/15 hover:border-white/30 hover:bg-white/10 hover:-translate-y-0.5 backdrop-blur-sm",
  white:
    "bg-white text-ink border-transparent shadow-[0_4px_20px_rgba(0,0,0,0.12)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.18)] hover:-translate-y-0.5",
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
  sm: "px-5 py-2.5 text-sm rounded-xl",
  default: "px-6 py-3.5 text-[15px] rounded-2xl",
  lg: "px-8 py-4 text-base rounded-2xl",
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
    "inline-flex items-center justify-center gap-2 whitespace-nowrap border font-display font-bold transition-all duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal focus-visible:outline-offset-2",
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
