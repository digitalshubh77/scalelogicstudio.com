import { Container } from "@/components/ui/Container";
import { LogoCloud } from "@/components/ui/LogoCloud";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

/* Illustrates the order of the funnel only. Widths are not data. */
const funnel = [
  { label: "Ad seen", width: "100%" },
  { label: "Form filled", width: "84%", note: "Where most agencies stop counting" },
  { label: "Qualified", width: "72%" },
  { label: "Booked or ordered", width: "66%", note: "What we optimise for and report", win: true },
  { label: "Sale closed", width: "50%" },
];

export function GrowthShowcase() {
  return (
    <section className="section-padding">
      <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
        <Reveal>
          <h2 className="text-[clamp(1.75rem,3.4vw,2.625rem)] font-bold">We measure the growth that matters</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Form fills go up while sales stay flat. Bookings and orders are what actually grow a business. So we track one
            line: what each real customer costs you, trending the right way.
          </p>
          <LogoCloud title="We run campaigns on" className="mt-8" />
        </Reveal>

        <RevealStagger>
          <ol className="space-y-2.5" aria-label="From ad to sale">
            {funnel.map((step) => (
              <li key={step.label}>
                <RevealItem className="flex flex-col gap-x-5 gap-y-1 sm:flex-row sm:items-center">
                <div className="sm:w-[60%] sm:flex-none">
                  <div
                    style={{ width: step.width }}
                    className={cn(
                      "flex h-14 items-center whitespace-nowrap pl-5 pr-8 text-lg font-bold [clip-path:polygon(0_0,100%_0,calc(100%-22px)_100%,0_100%)]",
                      step.win ? "bg-accent text-white" : "bg-[#e6eaf2] text-ink",
                    )}
                  >
                    {step.label}
                  </div>
                </div>
                {step.note && (
                  <p className={cn("text-[15px] leading-snug", step.win ? "font-semibold text-accent" : "text-muted")}>
                    {step.note}
                  </p>
                )}
                </RevealItem>
              </li>
            ))}
          </ol>
        </RevealStagger>
      </Container>
    </section>
  );
}
