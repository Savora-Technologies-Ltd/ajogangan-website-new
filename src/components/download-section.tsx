import { closing } from "@/content/site";
import { StoreBadges } from "./actions";
import { CircleMark } from "./circle-mark";
import { QrCode } from "./qr-code";

export function DownloadSection() {
  return (
    <section id="download" className="px-3 md:px-5">
      <div className="on-forest relative overflow-hidden rounded-[2.5rem] bg-forest text-white">
        <CircleMark className="absolute -right-28 -top-24 w-[30rem] max-w-none max-md:hidden lg:right-[-4rem] lg:w-[40rem]" />
        <div className="relative p-7 py-16 md:p-14 md:py-24 lg:px-20">
          <h2 className="headline">{closing.headline.map((line) => <span key={line} className="block">{line}</span>)}</h2>
          <p className="mt-5 max-w-md text-lg text-mist">{closing.text}</p>
          <div className="mt-10 flex items-center gap-7">
            <QrCode className="hidden size-36 shrink-0 md:block" />
            <div>
              <p className="mb-4 hidden max-w-60 text-mist md:block">{closing.qr}</p>
              <StoreBadges />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
