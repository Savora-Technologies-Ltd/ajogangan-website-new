import { CircleMark } from "@/components/circle-mark";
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
      <section className="px-3 md:px-5">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-forest text-white">
          <CircleMark count={8} active={5} className="absolute -bottom-32 -right-24 w-[34rem] max-lg:hidden" />
          <dl className="relative space-y-14 p-7 py-14 md:p-14 md:py-20 lg:max-w-[62%] lg:px-20">
            {[about.vision, about.mission].map((item) => (
              <div key={item.title}><dt className="text-lg text-mist">{item.title}</dt><dd className="mt-3 text-balance font-display text-3xl leading-tight tracking-tight md:text-4xl">{item.text}</dd></div>
            ))}
          </dl>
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
