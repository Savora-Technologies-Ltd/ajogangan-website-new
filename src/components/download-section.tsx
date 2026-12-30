/* eslint-disable @next/next/no-img-element -- ready-made sizes, so no resizing service is needed */
import { closing } from "@/content/site";
import { StoreBadges } from "./actions";
import { QrCode } from "./qr-code";

export function DownloadSection() {
  return (
    <section id="download" className="overflow-hidden bg-cloud">
      <div className="wrap flex flex-col items-center pt-20 text-center md:pt-24">
        <h2 className="text-[clamp(2.25rem,0.6rem+7.2vw,6rem)] font-bold leading-none tracking-[-0.022em]">{closing.headline.map((line) => <span key={line} className="block whitespace-nowrap">{line}</span>)}</h2>
        <p className="mt-6 max-w-xl text-balance text-lg">{closing.text}</p>
        <div className="mt-10 flex items-center gap-7">
          <QrCode className="hidden size-36 shrink-0 md:block" />
          <div className="md:text-left">
            <p className="mb-4 hidden md:block">{closing.qr}</p>
            <StoreBadges className="justify-center md:justify-start" />
          </div>
        </div>
        <div className="app-trio relative mt-10 aspect-[1600/845] w-[130vw] max-w-4xl shrink-0 overflow-clip sm:w-full md:mt-12" data-reveal role="img" aria-label={closing.phones}>
          {/* back to front: the centre phone overlaps the right one, and the left overlaps both */}
          {["right", "centre", "left"].map((phone) => (
            <img key={phone} data-phone={phone} src={`/art/phone-${phone}-800.webp`} srcSet={`/art/phone-${phone}-800.webp 800w, /art/phone-${phone}-1600.webp 1600w`} sizes="(min-width: 900px) 896px, (min-width: 640px) 100vw, 130vw" alt="" width={1600} height={845} loading="lazy" className="absolute inset-0 size-full max-w-none" />
          ))}
        </div>
      </div>
      <div className="weave h-10 md:h-14" data-reveal aria-hidden />
    </section>
  );
}
