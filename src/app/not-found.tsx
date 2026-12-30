import { NotFoundMessage } from "@/components/not-found-message";
import { SiteShell } from "@/components/site-shell";

export const metadata = { title: "Page not found" };

/** For addresses that match no page. (site)/not-found.tsx covers the rest, which already have the header and footer. */
export default function NotFound() {
  return <SiteShell><NotFoundMessage /></SiteShell>;
}
