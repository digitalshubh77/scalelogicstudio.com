import { Button } from "@/components/ui/Button";

export function ResultsCallout() {
  return (
    <div className="callout-premium">
      <p className="relative z-[1] font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent-deep">
        On your call
      </p>
      <h3 className="relative z-[1] mt-2 font-display text-xl font-extrabold text-ink md:text-2xl">
        We&apos;ll show you real numbers — on your call
      </h3>
      <p className="relative z-[1] mt-3 text-[15px] leading-relaxed text-muted">
        We don&apos;t post client results on this page. Not to hide them — a number from another town won&apos;t tell
        you what yours will do. On a free call, we&apos;ll walk through real booked-visit costs and show-up rates for a
        business like yours — live.
      </p>
      <Button href="/book-a-call" className="relative z-[1] mt-6">
        Book a Free Call
      </Button>
    </div>
  );
}
