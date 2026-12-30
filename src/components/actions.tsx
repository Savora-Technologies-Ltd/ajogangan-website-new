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

const badges = [
  { store: "google", href: site.stores.google, src: "/art/badges/google-play.svg", width: 180, alt: "Get it on Google Play (opens in a new tab)" },
  { store: "apple", href: site.stores.apple, src: "/art/badges/app-store.svg", width: 161, alt: "Download on the App Store (opens in a new tab)" },
] as const;

export function StoreBadges({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {badges.map(({ store, href, src, width, alt }) => (
        <a key={store} href={href} target="_blank" rel="noopener" className="press rounded-xl transition-opacity hover:opacity-85" onClick={() => track("store_click", { store })}>
          {/* eslint-disable-next-line @next/next/no-img-element -- an SVG needs no resizing */}
          <img src={src} alt={alt} width={width} height={54} className="h-13 w-auto" />
        </a>
      ))}
    </div>
  );
}
