"use client";

import { useState } from "react";
import { audiences } from "@/content/site";
import { Crowd, type Person } from "./face";

// Who appears above each example. The ground is a mid grey so that white and pale clothes stand out.
const casts: Person[][] = [["sade"], ["bayo"], ["halima", "jide", "ife"], ["amaka", "dayo", "funmi"], ["tobi", "sade", "gozie", "halima"]];

export function Audiences() {
  const [active, setActive] = useState(0);
  return (
    <section className="bg-white">
      <div className="wrap py-24 md:py-32">
      <h2 className="headline">{audiences.headline}</h2>
      <p className="mt-5 max-w-[60ch] text-lg">{audiences.text}</p>
      <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <ul className="border-t-2 border-ink">
          {audiences.items.map((item, i) => (
            <li key={item.name} className="border-b-2 border-ink/15">
              <button type="button" aria-pressed={i === active} onClick={() => setActive(i)} className="group flex w-full items-start gap-5 py-5 text-left md:py-6">
                <span className={`mt-1.5 size-5 shrink-0 rounded-full border-2 border-forest transition-colors duration-200 md:mt-2.5 ${i === active ? "bg-forest" : "group-hover:bg-fog"}`} aria-hidden />
                <span>
                  <span className="block font-display text-2xl font-bold tracking-tight md:text-4xl">{item.name}</span>
                  <span className="mt-1.5 block">{item.text}</span>
                </span>
              </button>
              {i === active && <div className="pb-6 lg:hidden"><Example index={i} /></div>}
            </li>
          ))}
        </ul>
        <div className="hidden lg:sticky lg:top-28 lg:block lg:self-start" aria-live="polite"><Example index={active} /></div>
      </div>
      </div>
    </section>
  );
}

function Example({ index }: { index: number }) {
  const { example } = audiences.items[index];
  return (
    <>
      <div className="overflow-hidden rounded-3xl bg-cloud">
        <Crowd key={index} people={casts[index]} className="swap-people h-44 bg-stone px-6 pt-5 *:max-w-39 md:h-56 md:*:max-w-51" />
        <div key={`text-${index}`} className="swap-text p-7 md:p-9">
        <h3 className="text-3xl font-bold tracking-tight">{example.title}</h3>
        <dl className="mt-6 divide-y divide-ink/10">
          {example.rows.map(([label, value]) => (
            <div key={label} className="flex items-baseline justify-between gap-4 py-4"><dt className="text-moss">{label}</dt><dd className="money text-lg font-semibold">{value}</dd></div>
          ))}
        </dl>
        </div>
      </div>
      <p className="mt-3 text-sm">{audiences.exampleNote}</p>
    </>
  );
}
