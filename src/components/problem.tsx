"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { problem } from "@/content/site";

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
    <section ref={root} className="wrap overflow-x-clip py-24 md:py-36">
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
        <h2 className="headline">{problem.headline.map((line) => <span key={line} className="block">{line}</span>)}</h2>
        <p className="max-w-[60ch] text-lg text-moss">{problem.text}</p>
      </div>

      <div className="pages mt-14 grid gap-6 md:grid-cols-2 md:gap-0">
        <figure className="relative z-10 -rotate-2 rounded-sm bg-[#fdfdf6] px-6 pb-8 pt-5 shadow-[0_14px_40px_-18px_rgb(16_35_29/0.45)] [background-image:linear-gradient(to_right,transparent_2.9rem,#e8a5a5_2.9rem,#e8a5a5_3rem,transparent_3rem),repeating-linear-gradient(transparent_0_2.9rem,#cfdfe6_2.9rem_3rem)] md:mr-6 md:px-10">
          <figcaption className="h-12 pl-8 font-display text-2xl font-medium leading-[3rem] md:pl-4">{notebook.title}</figcaption>
          <ul className="pl-8 font-display text-xl md:pl-4 md:text-2xl">
            {notebook.lines.map((line, i) => (
              <li key={line.text} className={`flex h-12 items-center gap-4 whitespace-nowrap ${skew[i]}`}>
                <span className={i === 3 ? "line-through decoration-2" : ""}>{line.text}</span>
                <span className="text-base text-[#8a2f2f] md:text-lg">{line.mark}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 rotate-2 pl-16 font-display text-xl font-semibold text-[#8a2f2f] md:text-2xl">{notebook.footnote}</p>
        </figure>
        <figure className="record rounded-3xl bg-mist-soft p-6 md:p-9">
          <figcaption className="flex items-center justify-between gap-4">
            <span className="font-display text-2xl font-medium">{record.title}</span>
            <span className="rounded-full bg-forest px-3.5 py-1.5 text-sm font-semibold text-white">{record.status}</span>
          </figcaption>
          <ul className="mt-4 divide-y divide-forest/15">
            {record.rows.map((row) => (
              <li key={row.name} className="grid h-13 grid-cols-[1fr_auto_6rem] items-center gap-4">
                <span className="font-medium">{row.name}</span>
                <span className="money">{row.amount}</span>
                <span className={`text-right text-sm font-semibold ${row.state === "Paid" ? "text-forest" : "text-ink"}`}>{row.state}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 inline-block rounded-full bg-lime px-4 py-2 text-sm font-semibold">{record.footnote}</p>
        </figure>
      </div>
      <p className="mt-6 text-sm text-moss">{problem.exampleNote}</p>

      <dl className="mt-12 border-t border-forest/20">
        {problem.pairs.map((pair) => (
          <div key={pair.before} className="grid gap-1 border-b border-forest/20 py-5 md:grid-cols-2 md:gap-10 md:py-6">
            <dt className="font-display text-xl text-moss md:text-2xl">{pair.before}</dt>
            <dd className="font-display text-xl font-semibold text-forest md:text-2xl">{pair.after}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
