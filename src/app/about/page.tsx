import { Crowd } from "@/components/face";
import { DownloadSection } from "@/components/download-section";
import { about, problem } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/about/", "About", "Why we built AjoGangan: to bring Nigeria’s trusted Ajo tradition into the digital age, with clearer records and more transparency.");

export default function About() {
  return (
    <>
      <section className="wrap grid gap-10 pb-20 pt-16 md:pb-28 md:pt-24 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-16">
        <h1 className="headline">{about.headline}</h1>
        <div className="max-w-[60ch] space-y-4 text-lg text-moss">{about.text.map((p) => <p key={p}>{p}</p>)}</div>
      </section>
      <section className="on-forest bg-forest text-white">
        <div className="weave h-16 md:h-24" data-reveal aria-hidden />
        <div className="wrap grid lg:grid-cols-[1.5fr_1fr] lg:gap-12">
          <dl className="space-y-14 py-16 md:py-24">
            {[about.vision, about.mission].map((item) => (
              <div key={item.title}><dt className="text-lg text-mist">{item.title}</dt><dd className="mt-3 text-balance font-display text-3xl font-bold leading-[1.1] tracking-tight md:text-5xl">{item.text}</dd></div>
            ))}
          </dl>
          <div className="self-end" data-reveal><Crowd people={["gozie", "jide", "efe"]} /></div>
        </div>
      </section>
      <section className="wrap py-24 md:py-32">
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-16">
          <h2 className="headline">{about.why.title}</h2>
          <p className="max-w-[60ch] text-lg text-moss">{about.why.text}</p>
        </div>
        <dl className="mt-12 border-t border-forest/20">
          {problem.pairs.map((pair) => (
            <div key={pair.before} className="grid gap-1 border-b border-forest/20 py-5 md:grid-cols-2 md:gap-10 md:py-6">
              <dt className="font-display text-xl text-moss md:text-2xl">{pair.before}</dt>
              <dd className="font-display text-xl font-semibold text-forest md:text-2xl">{pair.after}</dd>
            </div>
          ))}
        </dl>
      </section>
      <DownloadSection />
    </>
  );
}
