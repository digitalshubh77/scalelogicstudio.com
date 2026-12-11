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
    <div className="fixed inset-x-4 bottom-[calc(env(safe-area-inset-bottom)+5.5rem)] z-[75] rounded-xl border border-line bg-white p-5 shadow-[var(--shadow-panel)] md:inset-x-auto md:bottom-6 md:left-6 md:max-w-sm">
        <p className="text-[15px] leading-relaxed text-text">
          We use cookies and the Meta Pixel to measure site visits and ad performance. See our{" "}
          <Link href="/privacy" className="font-semibold text-accent underline underline-offset-2 hover:text-accent-deep">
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
          className="mt-4 min-h-11 rounded-lg bg-ink px-6 font-semibold text-white transition-colors hover:bg-ink-2"
        >
          Accept
        </button>
    </div>
  );
}
