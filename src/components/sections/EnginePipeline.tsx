"use client";

import { Reveal } from "@/components/ui/Reveal";

const stages = [
  { num: "01", title: "Reach", desc: "Reach the right homeowners and businesses  -  before they start searching." },
  { num: "02", title: "Filter", desc: "Remove time-wasters before they ever reach your team." },
  { num: "03", title: "Optimize", desc: "Train Meta to find people who actually book site visits." },
  { num: "04", title: "Respond Fast", desc: "Fast follow-up turns interest into booked visits." },
];

export function EnginePipeline() {
  return (
    <div className="pipeline-wrap grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stages.map((stage, i) => (
        <Reveal key={stage.num} delay={i * 0.08}>
          <div className="pipeline-stage-3d group p-5 sm:p-7">
            <div className="pipeline-num-3d mb-4">{stage.num}</div>
            <h3 className="relative z-[1] mb-2 text-lg font-extrabold text-white">
              {stage.title}
            </h3>
            <p className="relative z-[1] text-sm leading-relaxed text-white/75">
              {stage.desc}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
