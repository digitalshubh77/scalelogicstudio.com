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
        "eyebrow-premium mb-5",
        light && "eyebrow-premium--light",
        className,
      )}
    >
      <span className="eyebrow-premium-dot" />
      {children}
    </span>
  );
}
