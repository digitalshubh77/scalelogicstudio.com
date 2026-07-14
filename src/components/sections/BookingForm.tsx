"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { WHATSAPP_URL } from "@/lib/constants";
import { submitWeb3Form } from "@/lib/web3forms";
import { cn } from "@/lib/utils";

type BookingFormProps = {
  compact?: boolean;
  hideHeader?: boolean;
  className?: string;
};

const inputBase =
  "w-full rounded-lg border border-line/70 bg-surface/40 px-3 text-ink shadow-[inset_0_1px_2px_rgba(11,21,36,0.04)] transition-all placeholder:text-muted/45 hover:border-line focus:border-accent focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-accent/12";

const inputFull = cn(inputBase, "py-3 text-[15px]");
const inputCompact = cn(inputBase, "py-2.5 text-sm");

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

function formDataToObject(form: HTMLFormElement) {
  return Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
}

export function BookingForm({ compact = false, hideHeader = false, className }: BookingFormProps) {
  const router = useRouter();
  const inputClass = compact ? inputCompact : inputFull;
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const data = formDataToObject(e.currentTarget);
      await submitWeb3Form({
        ...data,
        subject: compact ? "New booking form (compact)" : "New booking form",
        form_name: compact ? "Booking Form - Compact" : "Booking Form",
      });
      router.push("/thank-you");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (compact) {
    return (
      <div className={className}>
        {!hideHeader && (
          <>
            <h3 className="font-display text-base font-extrabold tracking-tight text-ink">
              Check if your area is open
            </h3>
            <p className="mt-0.5 text-xs text-muted">Free 30-min call · WhatsApp reply fast</p>
          </>
        )}

        <form onSubmit={handleSubmit} className={hideHeader ? "" : "mt-3"}>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field id="bk-name" label="Your name">
              <input id="bk-name" type="text" name="name" placeholder="Full name" required className={inputClass} />
            </Field>
            <Field id="bk-phone" label="WhatsApp">
              <input id="bk-phone" type="tel" name="whatsapp" placeholder="+91 …" required className={inputClass} />
            </Field>
            <Field id="bk-business" label="Solar business type">
              <input
                id="bk-business"
                type="text"
                name="business_type"
                placeholder="Dealer, EPC, installer…"
                required
                className={inputClass}
              />
            </Field>
            <Field id="bk-budget" label="Monthly ad budget">
              <input
                id="bk-budget"
                type="text"
                name="budget"
                placeholder="e.g. ₹50,000 / month"
                required
                className={inputClass}
              />
            </Field>
          </div>

          <Field id="bk-email" label="Email" className="mt-3">
            <input id="bk-email" type="email" name="email" placeholder="you@company.com" required className={inputClass} />
          </Field>

          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

          <Button type="submit" disabled={submitting} className="mt-4 w-full py-3 text-sm" size="default">
            {submitting ? "Sending…" : "Get My Free Call →"}
          </Button>

          <p className="bk-muted mt-2.5 text-center text-[11px] leading-relaxed">
            <a href={WHATSAPP_URL} className="font-semibold text-accent-deep hover:text-accent">
              WhatsApp us
            </a>
            {" · "}
            <Link href="/privacy" className="text-accent-deep hover:text-accent">
              Privacy
            </Link>
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className={className}>
      <h3 className="text-xl font-extrabold tracking-tight text-ink">Request your free call</h3>
      <p className="mt-1 text-sm text-muted">Takes under a minute. We&apos;ll reply on WhatsApp fast.</p>

      <form onSubmit={handleSubmit} className="mt-2">
        <Field id="full-business" label="What kind of solar business do you run?" className="mt-4">
          <input
            id="full-business"
            type="text"
            name="business_type"
            placeholder="Solar dealer, EPC, installer…"
            required
            className={inputClass}
          />
        </Field>

        <Field id="full-challenge" label="Your biggest challenge right now" className="mt-4">
          <input
            id="full-challenge"
            type="text"
            name="challenge"
            placeholder="Junk leads, no-shows, scaling…"
            required
            className={inputClass}
          />
        </Field>

        <Field id="full-budget" label="Monthly ad budget" className="mt-4">
          <input
            id="full-budget"
            type="text"
            name="budget"
            placeholder="e.g. ₹25,000 – ₹1,00,000"
            required
            className={inputClass}
          />
        </Field>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Field id="full-name" label="Name">
            <input id="full-name" type="text" name="name" placeholder="Your name" required className={inputClass} />
          </Field>
          <Field id="full-company" label="Business name">
            <input id="full-company" type="text" name="company" placeholder="Your business" required className={inputClass} />
          </Field>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Field id="full-whatsapp" label="WhatsApp number">
            <input id="full-whatsapp" type="tel" name="whatsapp" placeholder="98765 43210" required className={inputClass} />
          </Field>
          <Field id="full-email" label="Email">
            <input id="full-email" type="email" name="email" placeholder="you@email.com" required className={inputClass} />
          </Field>
        </div>

        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

        <Button type="submit" disabled={submitting} className="mt-6 w-full" size="lg">
          {submitting ? "Sending…" : "Request My Free Call"}
        </Button>
        <p className="mt-3 text-center text-[13px] text-muted">
          By submitting, you agree to our{" "}
          <Link href="/privacy" className="text-accent-deep hover:text-accent">
            Privacy Policy
          </Link>
          .
        </p>
      </form>
      <p className="mt-4 text-center text-sm text-muted">
        Prefer WhatsApp?{" "}
        <a href={WHATSAPP_URL} className="font-semibold text-accent-deep hover:text-accent">
          Message us directly →
        </a>
      </p>
    </div>
  );
}
