import { Button } from "@/components/ui/Button";

export function ResultsCallout() {
  return (
    <div className="rounded-2xl border border-line/70 bg-white p-7 shadow-sm md:p-8">
      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent-deep">On your call</p>
      <h3 className="mt-2 font-display text-xl font-bold text-ink md:text-2xl">
        We&apos;ll show you real numbers — on your call
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-muted">
        We don&apos;t post client results on this page. Not to hide them — a number from another town won&apos;t tell
        you what yours will do. On a free call, we&apos;ll walk through real booked-visit costs and show-up rates for a
        business like yours — live.
      </p>
      <Button href="/book-a-call" className="mt-5">
        Book a Free Call
      </Button>
    </div>
  );
}
