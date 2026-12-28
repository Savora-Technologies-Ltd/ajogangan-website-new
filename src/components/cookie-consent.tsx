"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { loadTagManager, onConsentChange, readConsent, saveConsent } from "@/lib/analytics";

const REOPEN = "ajogangan-cookie-settings";

export function CookieConsent() {
  // "pending" on the server, so the banner never appears in the static HTML.
  const consent = useSyncExternalStore(onConsentChange, readConsent, () => "pending" as const);
  const [reopened, setReopened] = useState(false);

  useEffect(() => { if (consent === "accepted") loadTagManager(); }, [consent]);
  useEffect(() => {
    const open = () => setReopened(true);
    window.addEventListener(REOPEN, open);
    return () => window.removeEventListener(REOPEN, open);
  }, []);

  if (consent !== null && !reopened) return null;

  const choose = (value: "accepted" | "rejected") => {
    const withdrawn = consent === "accepted" && value === "rejected";
    saveConsent(value);
    setReopened(false);
    if (withdrawn) location.reload(); // the only way to stop scripts that already loaded
  };
  const button = "press h-11 flex-1 rounded-full border border-forest px-5 font-semibold text-forest hover:bg-mist-soft";
  return (
    <section aria-label="Cookie choices" className="fixed inset-x-3 bottom-3 z-40 rounded-3xl border border-forest/15 bg-white p-4 shadow-[0_10px_40px_-12px_rgb(0_74_58/0.5)] sm:left-auto sm:right-5 sm:w-96 sm:p-5">
      <p className="text-sm">
        We’d like to use analytics cookies to see how the site is used. <Link href="/privacy-policy/" className="font-medium text-forest underline underline-offset-2">Privacy policy</Link>
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" className={button} onClick={() => choose("rejected")}>Reject</button>
        <button type="button" className={button} onClick={() => choose("accepted")}>Accept</button>
      </div>
    </section>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(REOPEN))}>Cookie settings</button>;
}
