import { closing } from "@/content/site";
import { StoreBadges } from "./actions";
import { Gathering } from "./face";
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
        <div className="mt-12 w-full max-w-3xl md:mt-16">
          <Gathering />
        </div>
      </div>
      <div className="weave h-10 md:h-14" data-reveal aria-hidden />
    </section>
  );
}
