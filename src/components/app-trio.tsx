/* eslint-disable @next/next/no-img-element -- ready-made sizes, so no resizing service is needed */
import { closing } from "@/content/site";

/** Three phones cut off at the bottom, to stand on whatever comes next. They rise in one after another (needs RevealOnScroll). */
export function AppTrio({ className = "" }: { className?: string }) {
  return (
    <div className={`app-trio relative aspect-[1600/845] shrink-0 overflow-clip ${className}`} data-reveal role="img" aria-label={closing.phones}>
      {/* back to front: the centre phone overlaps the right one, and the left overlaps both */}
      {["right", "centre", "left"].map((phone) => (
        <img key={phone} data-phone={phone} src={`/art/phone-${phone}-800.webp`} srcSet={`/art/phone-${phone}-800.webp 800w, /art/phone-${phone}-1600.webp 1600w`} sizes="(min-width: 900px) 896px, (min-width: 640px) 100vw, 130vw" alt="" width={1600} height={845} loading="lazy" className="absolute inset-0 size-full max-w-none" />
      ))}
    </div>
  );
}
