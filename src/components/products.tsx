"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { products } from "@/content/site";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const rhythms = { Daily: 7, Weekly: 4, Monthly: 1 } as const;
type Rhythm = keyof typeof rhythms;
const GOAL = 300000;
const STEP = 50000;
const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;

export function Products() {
  const root = useRef<HTMLElement>(null);
  const [rhythm, setRhythm] = useState<Rhythm>("Weekly");
  const [saved, setSaved] = useState(150000);
  const [months, setMonths] = useState(3);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".seat", { scale: 0, duration: 0.5, ease: "back.out(1.6)", stagger: 0.07, scrollTrigger: { trigger: ".seats", start: "top 85%", once: true } });
      });
    },
    { scope: root },
  );

  const days = Array.from({ length: 28 }, (_, i) => (rhythm === "Daily" ? true : rhythm === "Weekly" ? i % 7 === 0 : i === 0));
  const chip = "cursor-pointer rounded-full border border-forest/35 px-4 py-2.5 text-sm font-semibold has-checked:border-forest has-checked:bg-forest has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-forest";

  return (
    <section ref={root} className="wrap py-24 md:py-36">
      <h2 className="headline">{products.headline.map((line) => <span key={line} className="block">{line}</span>)}</h2>
      <p className="mt-5 max-w-[60ch] text-lg text-moss">{products.text}</p>

      <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-12 md:gap-5">
        <article className="on-forest flex flex-col justify-between gap-12 rounded-[2.5rem] bg-forest p-7 text-white md:col-span-7 md:p-11">
          <Copy item={products.group} light />
          <div className="seats" aria-hidden>
            <div className="flex -space-x-3">
              {["A", "B", "C", "D", "E", "F", "G"].map((letter, i) => (
                <span key={letter} className={`seat grid aspect-square w-full max-w-18 place-items-center rounded-full border-4 border-forest font-display text-lg font-semibold text-ink md:text-xl ${i === 2 ? "bg-lime" : "bg-mist"}`}>{letter}</span>
              ))}
              <span className="seat grid aspect-square w-full max-w-18 place-items-center rounded-full border-2 border-dashed border-mist bg-forest text-2xl">+</span>
            </div>
            <p className="mt-4 text-sm text-mist">Example circle: 7 members, 1 slot open</p>
          </div>
        </article>

        <article className="flex flex-col justify-between gap-8 rounded-[2.5rem] border border-forest/25 p-7 md:col-span-5 md:p-9">
          <Copy item={products.ajou} />
          <div>
            <div className="grid grid-cols-7 gap-1.5" aria-hidden>
              {days.map((on, i) => <span key={i} className={`h-6 rounded-md transition-colors duration-300 ${on ? "bg-forest" : "bg-mist-soft"}`} />)}
            </div>
            <fieldset className="mt-5 flex flex-wrap gap-2">
              <legend className="sr-only">How often to save</legend>
              {(Object.keys(rhythms) as Rhythm[]).map((key) => (
                <label key={key} className={chip}><input type="radio" name="rhythm" className="sr-only" checked={rhythm === key} onChange={() => setRhythm(key)} />{key}</label>
              ))}
            </fieldset>
          </div>
        </article>

        <article className="flex flex-col justify-between gap-8 rounded-[2.5rem] bg-mist p-7 md:col-span-5 md:p-9">
          <Copy item={products.target} />
          <div>
            <p className="flex items-baseline justify-between gap-3"><span className="font-medium">School fees</span><span className="money text-sm">{naira(saved)} of {naira(GOAL)}</span></p>
            <div className="mt-3 h-5 overflow-hidden rounded-full bg-white" role="progressbar" aria-label="Example savings goal" aria-valuemin={0} aria-valuemax={GOAL} aria-valuenow={saved}>
              <div className="h-full w-full origin-left rounded-full bg-forest transition-transform duration-500 ease-out" style={{ transform: `translateX(${(saved / GOAL - 1) * 100}%)` }} />
            </div>
            <button type="button" className="mt-5 h-11 rounded-full bg-forest px-5 text-sm font-semibold text-white hover:bg-forest-deep" onClick={() => setSaved(saved >= GOAL ? 0 : saved + STEP)}>
              {saved >= GOAL ? "Goal reached. Start again" : `Add ${naira(STEP)}`}
            </button>
          </div>
        </article>

        <article className="grid gap-8 rounded-[2.5rem] bg-mist-soft p-7 md:col-span-7 md:grid-cols-[1fr_auto] md:items-end md:p-11">
          <div className="flex h-full flex-col justify-between gap-8">
            <Copy item={products.safelock} />
            <div>
              <label htmlFor="lock" className="font-medium">Lock for {months} {months === 1 ? "month" : "months"}</label>
              <input id="lock" type="range" min={1} max={12} value={months} onChange={(event) => setMonths(Number(event.target.value))} aria-valuetext={`${months} ${months === 1 ? "month" : "months"}`} className="mt-3 block h-8 w-full max-w-sm accent-forest" />
            </div>
          </div>
          <svg viewBox="0 0 160 160" className="size-36 justify-self-center md:size-48" aria-hidden>
            <circle cx="80" cy="80" r="70" fill="none" stroke="#c2dcd0" strokeWidth="14" />
            <circle cx="80" cy="80" r="70" fill="none" stroke="#005f4b" strokeWidth="14" strokeLinecap="round" pathLength={12} strokeDasharray={`${months} 12`} transform="rotate(-90 80 80)" className="transition-[stroke-dasharray] duration-300" />
            <path d="M64 76V65a16 16 0 0 1 32 0v11" fill="none" stroke="#10231d" strokeWidth="7" />
            <rect x="54" y="75" width="52" height="38" rx="9" fill="#10231d" /><circle cx="80" cy="94" r="5" fill="#9fe870" />
          </svg>
        </article>
      </div>
      <p className="mt-5 text-sm text-moss">Example amounts and periods.</p>
    </section>
  );
}

function Copy({ item, light }: { item: { name: string; text: string }; light?: boolean }) {
  return (
    <div>
      <h3 className={light ? "text-4xl font-medium tracking-tight md:text-5xl" : "text-3xl font-medium tracking-tight"}>{item.name}</h3>
      <p className={`mt-3 max-w-md ${light ? "text-lg text-mist" : "text-ink"}`}>{item.text}</p>
    </div>
  );
}
