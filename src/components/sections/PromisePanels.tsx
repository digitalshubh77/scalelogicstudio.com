import { RevealStagger, RevealItem } from "@/components/ui/Reveal";
import { KeyIcon, PinIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

function OwnershipVisual() {
  return (
    <ul className="w-full max-w-[270px] divide-y divide-line rounded-lg border border-line bg-white">
      {["Ad account", "Pixel and data", "Every lead", "Ad creative"].map((asset) => (
        <li key={asset} className="flex items-center justify-between px-4 py-2.5">
          <span className="font-medium text-ink">{asset}</span>
          <span className="flex items-center gap-1.5 text-[15px] font-semibold text-accent">
            <KeyIcon className="h-4 w-4" /> Yours
          </span>
        </li>
      ))}
    </ul>
  );
}

function AreaVisual() {
  return (
    <div className="grid w-[290px] -skew-x-[12deg] grid-cols-5 gap-1.5">
      {Array.from({ length: 15 }, (_, i) => (
        <span
          key={i}
          className={cn("grid h-14 place-items-center", i === 7 ? "bg-accent text-white" : "bg-[#dce2ee]")}
        >
          {i === 7 && <PinIcon className="h-7 w-7 skew-x-[12deg]" />}
        </span>
      ))}
    </div>
  );
}

function ReportVisual() {
  return (
    <div className="w-full max-w-[270px] rounded-lg border border-line bg-white p-5">
      <p className="text-[15px] text-muted">Sample report</p>
      <p className="font-semibold text-ink">Bookings by week</p>
      <div className="mt-4 flex h-[92px] items-end gap-2.5 border-b border-line">
        {[34, 48, 60, 88].map((height) => (
          <span key={height} className={cn("flex-1", height === 88 ? "bg-accent" : "bg-[#c9d5fb]")} style={{ height: `${height}%` }} />
        ))}
      </div>
    </div>
  );
}

const promises = [
  {
    title: "You own everything",
    description: "Your ad account, pixel and leads stay with you, always.",
    Visual: OwnershipVisual,
  },
  {
    title: "One business per area",
    description: "We don't work with your competitor in your market.",
    Visual: AreaVisual,
  },
  {
    title: "Clear reporting",
    description: "We focus on bookings, orders and visits, not vanity metrics.",
    Visual: ReportVisual,
  },
];

export function PromisePanels() {
  return (
    <RevealStagger className="grid gap-x-6 gap-y-10 md:grid-cols-3">
      {promises.map(({ title, description, Visual }) => (
        <RevealItem key={title}>
          <div className="flex h-64 items-center justify-center overflow-hidden rounded-xl bg-surface px-5" aria-hidden>
            <Visual />
          </div>
          <h3 className="mt-6 text-2xl font-bold">{title}</h3>
          <p className="mt-2 max-w-sm leading-relaxed text-muted">{description}</p>
        </RevealItem>
      ))}
    </RevealStagger>
  );
}
