"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { WHATSAPP_URL } from "@/lib/constants";
import { submitWeb3Form } from "@/lib/web3forms";

const inputClass =
  "w-full rounded-lg border border-line/70 bg-surface/40 px-3 py-2.5 text-sm text-ink shadow-[inset_0_1px_2px_rgba(11,21,36,0.04)] transition-all placeholder:text-muted/45 hover:border-line focus:border-accent focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-accent/12";

function Field({
  id,
  label,
  children,
  className,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block font-display text-xs font-semibold text-ink">
        {label}
      </label>
      {children}
    </div>
  );
}

export function ContactForm() {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
      await submitWeb3Form({
        ...data,
        subject: data._subject ?? "New contact form message",
        form_name: "Contact Form",
      });
      router.push("/thank-you");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <motion.div
      className="relative h-full overflow-hidden rounded-2xl border border-line/60 bg-white shadow-[0_16px_48px_rgba(11,21,36,0.08)]"
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="relative border-b border-line/50 bg-gradient-to-r from-ink to-[#101e32] px-5 py-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-white/55">
              <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulse-dot" />
              Reply in &lt; 4 hrs
            </span>
            <h3 className="mt-1 font-display text-lg font-extrabold tracking-tight text-white">Send a message</h3>
          </div>
          <span className="hidden rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[10px] font-medium text-white/60 sm:block">
            Solar only
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="relative p-5">
        <input type="hidden" name="_subject" value="New contact form message" />

        <div className="grid gap-3 sm:grid-cols-2">
          <Field id="contact-name" label="Your name">
            <input id="contact-name" type="text" name="name" placeholder="Full name" required className={inputClass} />
          </Field>
          <Field id="contact-phone" label="WhatsApp / Phone">
            <input id="contact-phone" type="tel" name="phone" placeholder="+91 …" required className={inputClass} />
          </Field>
          <Field id="contact-email" label="Email">
            <input id="contact-email" type="email" name="email" placeholder="you@company.com" required className={inputClass} />
          </Field>
          <Field id="contact-business" label="Business name">
            <input id="contact-business" type="text" name="business_name" placeholder="Solar company" required className={inputClass} />
          </Field>
          <Field id="contact-city" label="City / area">
            <input id="contact-city" type="text" name="city" placeholder="Pune, Maharashtra" required className={inputClass} />
          </Field>
          <Field id="contact-topic" label="Topic">
            <input id="contact-topic" type="text" name="topic" placeholder="Ads, pricing, area…" required className={inputClass} />
          </Field>
        </div>

        <Field id="contact-message" label="Message" className="mt-3">
          <textarea
            id="contact-message"
            name="message"
            rows={3}
            placeholder="Briefly describe your business and what you need help with…"
            required
            className={`${inputClass} min-h-[88px] resize-none`}
          />
        </Field>

        {error && <p className="mt-3 text-xs text-red-600">{error}</p>}

        <Button type="submit" disabled={submitting} className="mt-4 w-full py-3 text-sm">
          {submitting ? "Sending…" : "Send Message →"}
        </Button>

        <p className="mt-3 text-center text-[11px] leading-relaxed text-muted">
          <a href={WHATSAPP_URL} className="font-semibold text-accent-deep hover:text-accent">
            WhatsApp us
          </a>
          {" · "}
          <Link href="/privacy" className="text-accent-deep hover:text-accent">
            Privacy
          </Link>
        </p>
      </form>
    </motion.div>
  );
}
