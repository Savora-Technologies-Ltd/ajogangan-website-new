"use client";

import { site } from "@/content/site";
import { track } from "@/lib/analytics";
import { storeFor } from "@/lib/platform";

export type DialogName = "download" | "waitlist";
export const openDialog = (name: DialogName) => window.dispatchEvent(new CustomEvent("open-dialog", { detail: name }));

/** Works without JavaScript too: /download/ sends phones to their store. */
export function DownloadButton({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    // A plain link on purpose: /download/ is a redirect to an outside store, not a page.
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    <a
      href="/download/"
      rel="noopener"
      className={className}
      onClick={(event) => {
        const store = storeFor(navigator.userAgent);
        if (store) {
          // Leaving for a store, so keep this page open behind it.
          event.currentTarget.target = "_blank";
          return track("store_click", { store: store === site.stores.google ? "google" : "apple" });
        }
        event.preventDefault();
        openDialog("download");
      }}
    >
      {children}
    </a>
  );
}

export function WaitlistButton({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <button type="button" className={className} onClick={() => openDialog("waitlist")}>
      {children}
    </button>
  );
}

// TODO: swap for Google's and Apple's official badge artwork. The files on the live site are only 50px tall.
export function StoreBadges({ className = "" }: { className?: string }) {
  const badge = "press flex h-14 items-center gap-3 rounded-xl border border-white/25 bg-black px-4 text-left text-white hover:bg-ink";
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a href={site.stores.google} target="_blank" rel="noopener" className={badge} onClick={() => track("store_click", { store: "google" })}>
        <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden><path d="M5 3.2v17.6c0 .7.8 1.1 1.4.8l14-8.8a1 1 0 0 0 0-1.6l-14-8.8c-.6-.3-1.4.1-1.4.8z" /></svg>
        <span className="text-xs leading-tight">Get it on<span className="block text-lg font-semibold leading-tight">Google Play</span><span className="sr-only"> (opens in a new tab)</span></span>
      </a>
      <a href={site.stores.apple} target="_blank" rel="noopener" className={badge} onClick={() => track("store_click", { store: "apple" })}>
        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 3v12m-5-5 5 5 5-5M4 20h16" /></svg>
        <span className="text-xs leading-tight">Download on the<span className="block text-lg font-semibold leading-tight">App Store</span><span className="sr-only"> (opens in a new tab)</span></span>
      </a>
    </div>
  );
}
