"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { WHATSAPP_URL } from "@/lib/constants";
import { submitWeb3Form } from "@/lib/web3forms";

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

export function ContactForm() {
  const router = useRouter();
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
    <div className="rounded-xl border border-line bg-white p-6 shadow-[var(--shadow-panel)] md:p-8">
      <h2 className="text-2xl font-bold">Send a message</h2>
      <p className="mt-1.5 text-muted">We usually reply within 4 hours.</p>

      <form onSubmit={handleSubmit} className="mt-6">
        <input type="hidden" name="_subject" value="New contact form message" />

        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="contact-name" label="Your name">
            <input id="contact-name" type="text" name="name" placeholder="Full name" required className="field-input" />
          </Field>
          <Field id="contact-phone" label="WhatsApp / Phone">
            <input id="contact-phone" type="tel" name="phone" placeholder="+91 …" required className="field-input" />
          </Field>
          <Field id="contact-email" label="Email">
            <input id="contact-email" type="email" name="email" placeholder="you@company.com" required className="field-input" />
          </Field>
          <Field id="contact-business" label="Business name">
            <input id="contact-business" type="text" name="business_name" placeholder="Solar company" required className="field-input" />
          </Field>
          <Field id="contact-city" label="City / area">
            <input id="contact-city" type="text" name="city" placeholder="Pune, Maharashtra" required className="field-input" />
          </Field>
          <Field id="contact-topic" label="Topic">
            <input id="contact-topic" type="text" name="topic" placeholder="Ads, pricing, area…" required className="field-input" />
          </Field>
        </div>

        <Field id="contact-message" label="Message" className="mt-4">
          <textarea
            id="contact-message"
            name="message"
            rows={3}
            placeholder="Briefly describe your business and what you need help with…"
            required
            className="field-input min-h-[120px] resize-y"
          />
        </Field>

        {error && <p role="alert" className="mt-4 text-[15px] font-medium text-danger">{error}</p>}

        <Button type="submit" disabled={submitting} className="mt-5 w-full">
          {submitting ? "Sending…" : "Send message"}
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
