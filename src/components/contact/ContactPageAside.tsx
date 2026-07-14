"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { EMAIL, PHONE, PHONE_TEL, WHATSAPP_URL } from "@/lib/constants";
import { PAGE_HERO_IMAGES } from "@/lib/page-hero-images";

const steps = [
  { num: "01", title: "We read it", description: "Usually within a few hours." },
  { num: "02", title: "We reply", description: "WhatsApp or email, straight answers." },
  { num: "03", title: "Book if it fits", description: "Free 30-min call, no pressure." },
];

export const contactChannels = [
  {
    title: "WhatsApp",
    value: "Fastest reply",
    href: WHATSAPP_URL,
    hint: "Quick questions",
    border: "border-signal/20 hover:border-signal/40",
    iconBg: "bg-signal/15 text-signal",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      </svg>
    ),
  },
  {
    title: "Phone",
    value: PHONE,
    href: PHONE_TEL,
    hint: "Mon–Sat, 10–7",
    border: "border-accent/20 hover:border-accent/40",
    iconBg: "bg-accent/15 text-accent-deep",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    hint: "Detailed questions",
    border: "border-ink/10 hover:border-ink/20",
    iconBg: "bg-ink/8 text-ink",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m22 6-10 7L2 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function ContactChannelsRow() {
  const reduce = useReducedMotion();

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {contactChannels.map((channel, i) => (
        <motion.a
          key={channel.title}
          href={channel.href}
          className={`group flex items-center gap-3 rounded-xl border bg-white p-3.5 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(11,21,36,0.07)] ${channel.border}`}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05, duration: 0.4 }}
        >
          <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${channel.iconBg}`}>{channel.icon}</span>
          <span className="min-w-0 flex-1">
            <span className="block font-mono text-[9px] font-bold uppercase tracking-wider text-muted">{channel.title}</span>
            <span className="mt-0.5 block truncate font-display text-sm font-bold text-ink group-hover:text-accent-deep">
              {channel.value}
            </span>
          </span>
        </motion.a>
      ))}
    </div>
  );
}

export function ContactPageAside() {
  const reduce = useReducedMotion();
  const img = PAGE_HERO_IMAGES.contact;

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="grid gap-3 sm:grid-cols-3">
        {steps.map((step) => (
          <div key={step.num} className="rounded-xl border border-line/70 bg-surface/50 p-3.5">
            <span className="font-mono text-xs font-bold text-accent-deep">{step.num}</span>
            <p className="mt-1 font-display text-sm font-bold text-ink">{step.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">{step.description}</p>
          </div>
        ))}
      </div>

      <div className="relative min-h-[180px] flex-1 overflow-hidden rounded-2xl border border-line shadow-sm">
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 480px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-white/55">Strategy call</p>
          <h3 className="mt-1 font-display text-base font-bold text-white">Free funnel review</h3>
          <p className="mt-1 text-xs leading-relaxed text-white/65">Area check, ad setup review, honest fit call.</p>
          <Button href="/book-a-call" className="mt-3 w-full py-2.5 text-sm sm:w-auto">
            Book a Free Call →
          </Button>
        </div>
      </div>

      <p className="text-center text-xs text-muted lg:text-left">
        Sangli, Maharashtra · Serving solar businesses across India
      </p>
    </div>
  );
}

export function ContactFAQAside() {
  return (
    <div className="space-y-4 lg:sticky lg:top-28">
      <div className="rounded-xl border border-line/70 bg-white p-4">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent-deep">Need a human?</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          FAQs cover the basics. For your area, budget, or setup — message us or book a call.
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <Button href="/book-a-call" className="w-full py-2.5 text-sm">
            Book a Free Call
          </Button>
          <a
            href={WHATSAPP_URL}
            className="inline-flex w-full items-center justify-center rounded-xl border border-line/70 bg-surface/50 px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-signal/40 hover:bg-signal/5"
          >
            WhatsApp us →
          </a>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          { value: "< 4 hrs", label: "Reply time" },
          { value: "1 / area", label: "Exclusivity" },
          { value: "Solar only", label: "Focus" },
          { value: "You own it", label: "Your data" },
        ].map((item) => (
          <div key={item.label} className="rounded-xl border border-line/60 bg-white px-3 py-2.5 text-center">
            <p className="font-display text-sm font-extrabold text-ink">{item.value}</p>
            <p className="text-[10px] text-muted">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
