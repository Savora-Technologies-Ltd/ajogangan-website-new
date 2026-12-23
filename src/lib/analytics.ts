import { site } from "@/content/site";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

const KEY = "ajogangan-cookie-consent";
const CHANGED = "ajogangan-consent-changed";
export type Consent = "accepted" | "rejected" | null;

export function readConsent(): Consent {
  try {
    const value = localStorage.getItem(KEY);
    return value === "accepted" || value === "rejected" ? value : null;
  } catch {
    return null;
  }
}

export function saveConsent(value: Exclude<Consent, null>) {
  try {
    localStorage.setItem(KEY, value);
  } catch {}
  window.dispatchEvent(new Event(CHANGED));
}

export function onConsentChange(callback: () => void) {
  window.addEventListener(CHANGED, callback);
  return () => window.removeEventListener(CHANGED, callback);
}

export function loadTagManager() {
  if (document.getElementById("gtm")) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.id = "gtm";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${site.gtmId}`;
  document.head.appendChild(script);
}

/** Does nothing unless the visitor accepted cookies. Never pass personal details. */
export function track(event: "store_click" | "waitlist_submit", data: Record<string, string> = {}) {
  if (readConsent() !== "accepted") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...data });
}
