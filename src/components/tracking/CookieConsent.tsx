"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "sls-cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY) !== "accepted") {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-20 left-1/2 z-[75] w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 md:bottom-4">
      <div className="rounded-xl border border-line/80 bg-white p-4 shadow-[0_12px_40px_rgba(11,21,36,0.15)]">
        <p className="text-sm leading-relaxed text-muted">
          We use cookies and the Meta Pixel to measure site visits and ad performance. See our{" "}
          <Link href="/privacy" className="font-semibold text-accent-deep hover:text-accent">
            Privacy Policy
          </Link>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            localStorage.setItem(STORAGE_KEY, "accepted");
            setVisible(false);
          }}
          className="mt-3 w-full rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ink/90"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
