import { Button } from "@/components/ui/Button";

export function ResultsCallout() {
  return (
    <div className="rounded-xl border border-line bg-white p-7 md:p-10">
      <h3 className="text-2xl font-bold">Why there are no client numbers on this page</h3>
      <p className="mt-4 text-lg leading-relaxed text-muted">
        Not to hide them. A number from another business won&apos;t tell you what yours will do. On a free call, we&apos;ll
        walk through real costs and show-up rates for a business like yours, live.
      </p>
      <Button href="/book-a-call" className="mt-7">
        Book a free call
      </Button>
    </div>
  );
}
