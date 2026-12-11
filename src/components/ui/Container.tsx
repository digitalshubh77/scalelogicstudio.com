import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
  width = "max-w-[1200px]",
}: {
  children: React.ReactNode;
  className?: string;
  width?: string;
}) {
  return (
    <div className={cn("mx-auto w-full px-5 sm:px-8", width, className)}>
      {children}
    </div>
  );
}
