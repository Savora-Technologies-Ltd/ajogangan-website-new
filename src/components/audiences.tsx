"use client";

import { useState } from "react";
import { audiences } from "@/content/site";

export function Audiences() {
  const [active, setActive] = useState(0);
  return (
    <section className="wrap pb-24 md:pb-36">
      <h2 className="headline">{audiences.headline}</h2>
      <p className="mt-5 max-w-[60ch] text-lg text-moss">{audiences.text}</p>
      <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <ul className="border-t border-forest/20">
          {audiences.items.map((item, i) => (
            <li key={item.name} className="border-b border-forest/20">
              <button type="button" aria-pressed={i === active} onClick={() => setActive(i)} className="group flex w-full items-start gap-5 py-5 text-left md:py-6">
                <span className={`mt-1.5 size-5 shrink-0 rounded-full border-2 border-forest transition-colors md:mt-2.5 ${i === active ? "bg-lime" : "group-hover:bg-mist"}`} aria-hidden />
                <span>
                  <span className="block font-display text-2xl font-medium tracking-tight md:text-3xl">{item.name}</span>
                  <span className="mt-1 block text-moss">{item.text}</span>
                </span>
              </button>
              {i === active && <div className="pb-6 lg:hidden"><Example index={i} /></div>}
            </li>
          ))}
        </ul>
        <div className="hidden lg:sticky lg:top-28 lg:block lg:self-start" aria-live="polite"><Example index={active} /></div>
      </div>
    </section>
  );
}

function Example({ index }: { index: number }) {
  const { example } = audiences.items[index];
  return (
    <>
      <div className="rounded-[2rem] bg-forest p-7 text-white md:p-9">
        <h3 className="text-2xl font-medium">{example.title}</h3>
        <dl className="mt-6 divide-y divide-mist/25">
          {example.rows.map(([label, value]) => (
            <div key={label} className="flex items-baseline justify-between gap-4 py-4"><dt className="text-mist">{label}</dt><dd className="money text-lg font-semibold">{value}</dd></div>
          ))}
        </dl>
      </div>
      <p className="mt-3 text-sm text-moss">{audiences.exampleNote}</p>
    </>
  );
}
