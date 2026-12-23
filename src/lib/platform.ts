import { site } from "@/content/site";

/** The store for a phone's browser, or null on desktop. */
export function storeFor(userAgent: string): string | null {
  if (/android/i.test(userAgent)) return site.stores.google;
  if (/iphone|ipad|ipod/i.test(userAgent)) return site.stores.apple;
  return null;
}
