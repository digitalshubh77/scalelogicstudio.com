"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { WHATSAPP_URL } from "@/lib/constants";
import { submitWeb3Form } from "@/lib/web3forms";

type BookingFormProps = {
  compact?: boolean;
  hideHeader?: boolean;
  idPrefix?: string;
  className?: string;
};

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
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {children}
    </div>
  );
}

function formDataToObject(form: HTMLFormElement) {
  return Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
}

export function BookingForm({ compact = false, hideHeader = false, idPrefix = "bk", className }: BookingFormProps) {
  const router = useRouter();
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
            <h3 className="text-2xl font-bold">
              Check if your area is open
            </h3>
            <p className="mt-1.5 text-muted">Free 30-minute call. We reply on WhatsApp.</p>
          </>
        )}

        <form onSubmit={handleSubmit} className={hideHeader ? "" : "mt-5"}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id={`${idPrefix}-name`} label="Your name">
              <input id={`${idPrefix}-name`} type="text" name="name" placeholder="Full name" required className="field-input" />
            </Field>
            <Field id={`${idPrefix}-phone`} label="WhatsApp">
              <input id={`${idPrefix}-phone`} type="tel" name="whatsapp" placeholder="+91 …" required className="field-input" />
            </Field>
            <Field id={`${idPrefix}-business`} label="Business type">
              <input
                id={`${idPrefix}-business`}
                type="text"
                name="business_type"
                placeholder="Solar, travel…"
                required
                className="field-input"
              />
            </Field>
            <Field id={`${idPrefix}-budget`} label="Monthly ad budget">
              <input
                id={`${idPrefix}-budget`}
                type="text"
                name="budget"
                placeholder="e.g. ₹50,000"
                required
                className="field-input"
              />
            </Field>
          </div>

          <Field id={`${idPrefix}-email`} label="Email" className="mt-4">
            <input id={`${idPrefix}-email`} type="email" name="email" placeholder="you@company.com" required className="field-input" />
          </Field>

          {error && <p role="alert" className="mt-3 text-[15px] font-medium text-danger">{error}</p>}

          <Button type="submit" disabled={submitting} className="mt-5 w-full">
            {submitting ? "Sending…" : "Get my free call"}
          </Button>

          <p className="mt-4 text-center text-sm text-muted">
            <a href={WHATSAPP_URL} className="font-semibold text-accent hover:text-accent-deep">
              WhatsApp us
            </a>
            {" · "}
            <Link href="/privacy" className="text-accent hover:text-accent-deep">
              Privacy
            </Link>
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className={className}>
      <h3 className="text-2xl font-bold">Request your free call</h3>
      <p className="mt-1.5 text-muted">Takes under a minute. We&apos;ll reply on WhatsApp fast.</p>

      <form onSubmit={handleSubmit} className="mt-2">
        <Field id="full-business" label="What kind of business do you run?" className="mt-4">
          <input
            id="full-business"
            type="text"
            name="business_type"
            placeholder="Solar, real estate, travel, online store…"
            required
            className="field-input"
          />
        </Field>

        <Field id="full-challenge" label="Your biggest challenge right now" className="mt-4">
          <input
            id="full-challenge"
            type="text"
            name="challenge"
            placeholder="Junk leads, no-shows, scaling…"
            required
            className="field-input"
          />
        </Field>

        <Field id="full-budget" label="Monthly ad budget" className="mt-4">
          <input
            id="full-budget"
            type="text"
            name="budget"
            placeholder="e.g. ₹25,000 – ₹1,00,000"
            required
            className="field-input"
          />
        </Field>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field id="full-name" label="Name">
            <input id="full-name" type="text" name="name" placeholder="Your name" required className="field-input" />
          </Field>
          <Field id="full-company" label="Business name">
            <input id="full-company" type="text" name="company" placeholder="Your business" required className="field-input" />
          </Field>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field id="full-whatsapp" label="WhatsApp number">
            <input id="full-whatsapp" type="tel" name="whatsapp" placeholder="98765 43210" required className="field-input" />
          </Field>
          <Field id="full-email" label="Email">
            <input id="full-email" type="email" name="email" placeholder="you@email.com" required className="field-input" />
          </Field>
        </div>

        {error && <p role="alert" className="mt-4 text-[15px] font-medium text-danger">{error}</p>}

        <Button type="submit" disabled={submitting} className="mt-6 w-full" size="lg">
          {submitting ? "Sending…" : "Request my free call"}
        </Button>
        <p className="mt-3 text-center text-sm text-muted">
          By submitting, you agree to our{" "}
          <Link href="/privacy" className="text-accent hover:text-accent-deep">
            Privacy Policy
          </Link>
          .
        </p>
      </form>
      <p className="mt-4 text-center text-sm text-muted">
        Prefer WhatsApp?{" "}
        <a href={WHATSAPP_URL} className="font-semibold text-accent hover:text-accent-deep">
          Message us directly
        </a>
      </p>
    </div>
  );
}
