import { cn } from "@/lib/utils";
import { TiltCard } from "./TiltCard";

export function FeatureCard({
  title,
  description,
  icon,
  href,
  showMore = false,
  tilt = true,
  dark = false,
  className,
}: {
  title: string;
  description: string;
  icon?: React.ReactNode;
  href?: string;
  showMore?: boolean;
  tilt?: boolean;
  dark?: boolean;
  className?: string;
}) {
  const inner = (
    <div
      className={cn(
        "group/card group h-full rounded-3xl border p-7 transition-all duration-300 md:p-8",
        dark
          ? "card-3d-dark border-white/10 bg-white/[0.04] backdrop-blur-sm hover:border-white/20 hover:bg-white/[0.07]"
          : "card-premium border-line/60",
        className
      )}
    >
      {icon && (
        <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-accent/15 to-accent/5 ring-1 ring-accent/10">
          <div className="h-6 w-6 text-accent-deep [&_svg]:h-full [&_svg]:w-full [&_svg]:stroke-accent-deep">
            {icon}
          </div>
        </div>
      )}
      <h3 className={cn("mb-2.5 text-lg font-bold tracking-tight", dark ? "text-white" : "text-ink")}>
        {title}
      </h3>
      <p className={cn("text-[15px] leading-relaxed", dark ? "text-white/65" : "text-muted")}>
        {description}
      </p>
      {showMore && (
        <span className="card-premium-cta">
          Learn More
          <span className="card-premium-cta-icon" aria-hidden>
            →
          </span>
        </span>
      )}
    </div>
  );

  const content = href ? (
    <a href={href} className="group block h-full">
      {inner}
    </a>
  ) : (
    inner
  );

  if (tilt && !dark) {
    return <TiltCard className="h-full">{content}</TiltCard>;
  }

  return content;
}
