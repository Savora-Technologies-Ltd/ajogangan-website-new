"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { problem } from "@/content/site";
import { asPerson, Face, ground } from "./face";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const skew = ["-rotate-3 translate-x-1", "rotate-2 translate-x-6", "-rotate-1 -translate-x-1", "rotate-3 translate-x-4"];

export function Problem() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // The clean record slides out from under the notebook page as you scroll.
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
        gsap.from(".record", { xPercent: -52, rotation: -5, ease: "none", scrollTrigger: { trigger: ".pages", start: "top 85%", end: "top 25%", scrub: 0.6 } });
      });
    },
    { scope: root },
  );
  const { notebook, record } = problem;
  return (
    <section ref={root} className="overflow-x-clip bg-cloud">
      <div className="wrap py-24 md:py-32">
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
        <h2 className="headline">{problem.headline.map((line) => <span key={line} className="block">{line}</span>)}</h2>
        <p className="max-w-[60ch] text-lg text-moss">{problem.text}</p>
      </div>

      <div className="pages mt-14 grid gap-6 md:grid-cols-2 md:gap-0">
        <figure data-reveal className="relative z-10 -rotate-2 rounded-sm bg-[#fdfdf6] px-6 pb-8 pt-5 shadow-[0_14px_40px_-18px_rgb(16_35_29/0.45)] [background-image:linear-gradient(to_right,transparent_2.9rem,#e8a5a5_2.9rem,#e8a5a5_3rem,transparent_3rem),repeating-linear-gradient(transparent_0_2.9rem,#cfdfe6_2.9rem_3rem)] md:mr-6 md:px-10">
          <figcaption className="h-12 pl-8 font-display text-2xl font-medium leading-[3rem] md:pl-4">{notebook.title}</figcaption>
          <ul className="pl-8 font-display text-xl md:pl-4 md:text-2xl">
            {notebook.lines.map((line, i) => (
              <li key={line.text} className={`flex h-12 items-center gap-4 whitespace-nowrap ${skew[i]}`}>
                <span className={i === 3 ? "strike relative after:absolute after:inset-x-0 after:top-[55%] after:h-0.5 after:origin-left after:bg-current" : ""}>{line.text}</span>
                <span className="text-base text-[#8a2f2f] md:text-lg">{line.mark}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 rotate-2 pl-16 font-display text-xl font-semibold text-[#8a2f2f] md:text-2xl">{notebook.footnote}</p>
        </figure>
        <figure data-reveal className="record rounded-2xl bg-white p-6 shadow-[0_18px_50px_-24px_rgb(16_35_29/0.35)] md:p-9">
          <figcaption className="flex items-center justify-between gap-4">
            <span className="font-display text-2xl font-bold tracking-tight md:text-3xl">{record.title}</span>
            <span className="shrink-0 whitespace-nowrap rounded-full bg-fog px-3.5 py-1.5 text-sm font-semibold">{record.status}</span>
          </figcaption>
          <ul className="mt-4 divide-y divide-ink/10">
            {record.rows.map((row) => (
              <li key={row.name} className="grid h-17 grid-cols-[3rem_1fr_auto_5.25rem] items-center gap-3 md:gap-4">
                <span className={`size-12 overflow-hidden rounded-xl ${ground[asPerson(row.name)]}`}><Face sizes="48px" person={asPerson(row.name)} className="size-full" /></span>
                <span className="font-semibold">{row.name}</span>
                <span className="money">{row.amount}</span>
                <span className={`text-right text-sm font-semibold ${row.state === "Paid" ? "text-forest" : "text-ink"}`}>{row.state}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 inline-block rounded-full bg-lime px-4 py-2 text-sm font-semibold text-ink">{record.footnote}</p>
        </figure>
      </div>
      <p className="mt-6 text-sm">{problem.exampleNote}</p>

      <dl className="mt-12 border-t-2 border-ink">
        {problem.pairs.map((pair) => (
          <div key={pair.before} className="grid gap-1 border-b-2 border-ink/15 py-5 md:grid-cols-2 md:gap-10 md:py-6">
            <dt className="font-display text-xl font-medium text-moss md:text-2xl">{pair.before}</dt>
            <dd className="font-display text-xl font-bold text-forest md:text-2xl">{pair.after}</dd>
          </div>
        ))}
      </dl>
      </div>
    </section>
  );
}
