import { RevealStagger, RevealItem } from "@/components/ui/Reveal";

const defaultStages = [
  { title: "Reach", description: "Reach the right buyers in your market before they start searching." },
  { title: "Filter", description: "Remove time-wasters before they ever reach your team." },
  { title: "Optimize", description: "Train Meta to find people who actually book or buy." },
  { title: "Respond fast", description: "Fast follow-up turns interest into booked customers." },
];

/** Place inside a `.section-dark` section. */
export function EnginePipeline({ stages = defaultStages }: { stages?: { title: string; description: string }[] }) {
  return (
    <RevealStagger className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {stages.map((stage, i) => (
        <RevealItem key={stage.title}>
          <div className="relative border-t border-white/30 pt-7">
            <span className="absolute -top-1.5 left-0.5 h-3 w-6 -skew-x-[24deg] bg-accent-light" aria-hidden />
            <h3 className="text-2xl font-bold">
              <span className="text-accent-light">{i + 1}.</span> {stage.title}
            </h3>
            <p className="mt-3 leading-relaxed">{stage.description}</p>
          </div>
        </RevealItem>
      ))}
    </RevealStagger>
  );
}
