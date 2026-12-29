import { closing } from "@/content/site";
import { StoreBadges } from "./actions";
import { Gathering } from "./face";
import { QrCode } from "./qr-code";

export function DownloadSection() {
  return (
    <section id="download" className="overflow-hidden bg-cloud">
      <div className="wrap grid lg:grid-cols-[1fr_1.25fr] lg:gap-10">
        <div className="pt-20 md:pt-28 lg:pb-28">
          <h2 className="text-[clamp(2.75rem,1.4rem+5.6vw,6rem)] font-bold leading-[0.95] tracking-[-0.04em]">{closing.headline.map((line) => <span key={line} className="block">{line}</span>)}</h2>
          <p className="mt-6 max-w-md text-lg">{closing.text}</p>
          <div className="mt-10 flex items-center gap-7">
            <QrCode className="hidden size-36 shrink-0 md:block" />
            <div>
              <p className="mb-4 hidden max-w-60 md:block">{closing.qr}</p>
              <StoreBadges />
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-end lg:mt-24">
          <Gathering />
        </div>
      </div>
      <div className="weave h-10 md:h-14" data-reveal aria-hidden />
    </section>
  );
}
