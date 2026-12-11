"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { CheckIcon, CrossIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { INDUSTRIES } from "@/lib/industries";
import { cn } from "@/lib/utils";

const tripPhoto = INDUSTRIES.find((i) => i.name === "Travel")!.image.src;

/* One made-up travel enquiry followed through all four steps. Labelled "Example" on the page. */

function AdMock() {
  return (
    <div className="w-full max-w-[320px] overflow-hidden rounded-xl bg-white text-text shadow-[var(--shadow-panel)]">
      <div className="flex items-center gap-3 p-4">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-accent font-bold text-white">T</span>
        <div className="leading-tight">
          <p className="font-semibold text-ink">Your travel brand</p>
          <p className="text-sm text-muted">Sponsored</p>
        </div>
      </div>
      <div className="relative aspect-[5/4]">
        <Image src={tripPhoto} alt="" fill sizes="320px" className="object-cover" />
      </div>
      <div className="flex items-center justify-between gap-4 p-4">
        <p className="font-semibold leading-snug text-ink">5 days in the mountains, fully planned</p>
        <span className="flex-none rounded-lg bg-accent-soft px-3 py-2 text-sm font-semibold text-accent">Enquire</span>
      </div>
    </div>
  );
}

function Choice({ label, picked }: { label: string; picked?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-[15px] font-medium",
        picked ? "border-accent bg-accent text-white" : "border-line text-muted",
      )}
    >
      {picked && <CheckIcon className="h-4 w-4" />}
      {label}
    </span>
  );
}

function FilterMock() {
  return (
    <div className="w-full max-w-[360px] overflow-hidden rounded-xl bg-white text-text shadow-[var(--shadow-panel)]">
      <div className="space-y-6 p-6">
        <div>
          <p className="mb-3 font-semibold text-ink">When do you want to travel?</p>
          <div className="flex flex-wrap gap-2">
            <Choice label="This month" picked />
            <Choice label="Later" />
            <Choice label="Just looking" />
          </div>
        </div>
        <div>
          <p className="mb-3 font-semibold text-ink">Budget per person?</p>
          <div className="flex flex-wrap gap-2">
            <Choice label="Under ₹10,000" />
            <Choice label="₹25,000+" picked />
          </div>
        </div>
      </div>
      <p className="flex items-center gap-2.5 bg-accent-soft px-6 py-4 font-semibold text-accent-deep">
        <CheckIcon className="h-5 w-5" /> Good fit. Sent to your team
      </p>
    </div>
  );
}

function SignalMock() {
  const rows = [
    { label: "Clicked the ad", sent: false },
    { label: "Filled the form", sent: false },
    { label: "Booked the trip", sent: true },
  ];
  return (
    <div className="w-full max-w-[360px] overflow-hidden rounded-xl bg-white text-text shadow-[var(--shadow-panel)]">
      <p className="border-b border-line px-6 py-4 font-semibold text-ink">What we teach Meta to look for</p>
      <ul className="divide-y divide-line">
        {rows.map((row) => (
          <li
            key={row.label}
            className={cn("flex items-center gap-3.5 px-6 py-4", row.sent ? "bg-accent font-semibold text-white" : "text-muted")}
          >
            {row.sent ? <CheckIcon className="h-5 w-5" /> : <CrossIcon className="h-5 w-5" />}
            {row.label}
          </li>
        ))}
      </ul>
      <p className="px-6 py-4 leading-snug text-muted">Meta then finds more people like the ones who booked.</p>
    </div>
  );
}

function ChatMock() {
  const bubble = "max-w-[84%] rounded-xl px-4 py-2.5 text-[15px] leading-snug text-ink";
  return (
    <div className="w-full max-w-[340px] overflow-hidden rounded-xl bg-[#efeae2] shadow-[var(--shadow-panel)]">
      <div className="flex items-center gap-3 bg-[#075e54] px-5 py-3.5 text-white">
        <WhatsAppIcon className="h-6 w-6" />
        <p className="font-semibold">Your team</p>
      </div>
      <div className="flex flex-col gap-2.5 p-5">
        <p className={cn(bubble, "self-end bg-[#d9fdd3]")}>
          Hi Rahul, thanks for asking about the mountain trip. Can we call you today?
        </p>
        <p className={cn(bubble, "self-start bg-white")}>Yes, 5 pm works</p>
        <p className={cn(bubble, "self-end bg-[#d9fdd3]")}>Done. Your call is booked for 5 pm today.</p>
        <p className={cn(bubble, "self-start bg-white")}>Great, thank you!</p>
      </div>
    </div>
  );
}

const steps = [
  {
    title: "Reach",
    description: "We put a clear offer in front of the right buyers in your market, before they start searching.",
    Mock: AdMock,
  },
  {
    title: "Filter",
    description: "A few simple questions remove time-wasters before they ever reach your team.",
    Mock: FilterMock,
  },
  {
    title: "Optimize",
    description: "We tell Meta who actually booked or bought, so it goes and finds more people like them.",
    Mock: SignalMock,
  },
  {
    title: "Respond fast",
    description: "Every good lead gets a WhatsApp and a call within minutes, while they're still interested.",
    Mock: ChatMock,
  },
];

function Step({
  index,
  active,
  onEnter,
}: {
  index: number;
  active: boolean;
  onEnter: (index: number) => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  // A thin band across the middle of the screen decides which step is current
  const centred = useInView(ref, { margin: "-48% 0px -48% 0px" });
  const { title, description, Mock } = steps[index];

  useEffect(() => {
    if (centred) onEnter(index);
  }, [centred, index, onEnter]);

  return (
    <li ref={ref} className="lg:flex lg:min-h-[52vh] lg:items-center">
      <div
        className={cn(
          "border-l-2 pl-6 transition-[border-color,opacity] duration-300 lg:pl-9",
          active ? "border-accent-light" : "border-accent-light lg:border-white/20 lg:opacity-55",
        )}
      >
        <h3 className="text-3xl font-bold lg:text-4xl">
          <span className="text-accent-light">{index + 1}.</span> {title}
        </h3>
        <p className="mt-4 max-w-md text-lg leading-relaxed">{description}</p>
      </div>
      <div className="mt-8 flex flex-col items-center lg:hidden" aria-hidden>
        <p className="mb-3 text-[15px] font-medium text-white/75">Example</p>
        <Mock />
      </div>
    </li>
  );
}

/** Place inside a `.section-dark` section. Scroll-led on desktop, stacked on mobile. */
export function EngineStory() {
  const [active, setActive] = useState(0);
  const ActiveMock = steps[active].Mock;

  return (
    <div className="lg:grid lg:grid-cols-2 lg:gap-16">
      <ol className="space-y-16 lg:space-y-0">
        {steps.map((step, i) => (
          <Step key={step.title} index={i} active={i === active} onEnter={setActive} />
        ))}
      </ol>

      <div className="hidden lg:block" aria-hidden>
        <div className="sticky top-[calc(50vh-222px)] flex h-[520px] items-center justify-center overflow-hidden rounded-xl bg-ink-2">
          <div className="absolute inset-y-0 left-[34%] w-[44%] -skew-x-[12deg] bg-accent" />
          <p className="absolute left-6 top-5 text-[15px] font-medium text-white/75">Example</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              className="relative flex w-full justify-center px-8"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.26, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <ActiveMock />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
