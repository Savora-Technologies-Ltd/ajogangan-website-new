"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="font-medium">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-red-700">{error}</p>}
    </div>
  );
}

/** Spam trap, consent line, failure message and button: the same at the foot of every form. */
export function FormEnd({ status, consent, failure, label, sending }: { status: string; consent: string; failure: string; label: string; sending: string }) {
  return (
    <>
      <div className="absolute -left-[9999px]" aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <p className="text-sm text-moss">
        {consent} <Link href="/privacy-policy/" className="font-medium text-forest underline underline-offset-2">privacy policy</Link>.
      </p>
      <div role="alert">{status === "failed" && <p className="rounded-xl border border-red-700 p-4 font-medium text-red-700">{failure}</p>}</div>
      <button type="submit" aria-disabled={status === "sending"} className="press h-13 w-full rounded-full bg-forest px-6 font-semibold text-white hover:bg-forest-deep aria-disabled:opacity-70">
        {status === "sending" ? sending : label}
      </button>
    </>
  );
}

export function FormSaved({ children }: { children: React.ReactNode }) {
  const message = useRef<HTMLParagraphElement>(null);
  useEffect(() => message.current?.focus(), []);
  return <p ref={message} tabIndex={-1} className="mt-6 rounded-2xl bg-mist-soft p-5 text-lg font-medium text-forest">{children}</p>;
}
