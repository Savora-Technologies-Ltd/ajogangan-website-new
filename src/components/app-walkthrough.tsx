"use client";

import { useEffect, useRef, useState } from "react";
import { walkthrough } from "@/content/site";
import { AppScreen, PhoneFrame } from "./phone";

const N = walkthrough.items.length;

/** One phone that moves through four screens. It plays only while in view, and stops when someone picks a step or pauses. */
export function AppWalkthrough() {
  const root = useRef<HTMLDivElement>(null);
  const [{ active, previous }, setStep] = useState({ active: 0, previous: -1 });
  const [mode, setMode] = useState<"auto" | "picked" | "paused">("auto"); // a picked screen still scrolls once
  const [inView, setInView] = useState(false);
  const playState = { animationPlayState: inView && mode !== "paused" ? "running" : "paused" };

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  const go = (next: number) => setStep((step) => (step.active === next ? step : { active: next, previous: step.active }));

  return (
    <section className="bg-white">
      <div ref={root} className="wrap grid gap-10 pb-24 md:pb-32 lg:grid-cols-[1fr_1.15fr] lg:gap-x-20">
        <h2 className="headline lg:self-end">{walkthrough.headline.map((line) => <span key={line} className="block">{line}</span>)}</h2>
        <div className="grid place-items-center rounded-[2rem] bg-mist py-10 md:py-14 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <PhoneFrame view="angle" className="w-[min(74vw,20rem)] md:w-80 lg:w-[23rem]">
            {walkthrough.items.map((item, i) => {
              const shown = i === active || i === previous;
              return (
                <div
                  key={item.title}
                  className={`absolute inset-0 bg-white ${i === active ? `z-10 ${previous < 0 ? "" : "screen-in"}` : i === previous ? "screen-out" : "invisible"}`}
                  onAnimationEnd={(event) => { if (event.animationName === "screen-out") setStep((step) => ({ ...step, previous: -1 })); }}
                  aria-hidden={i !== active}
                >
                  <AppScreen screen={item.screen} className={shown ? "screen-read" : ""} style={playState} sizes="(min-width: 1024px) 300px, (min-width: 768px) 260px, 60vw" />
                </div>
              );
            })}
          </PhoneFrame>
        </div>
        <div>
          <ol>
            {walkthrough.items.map((item, i) => (
              <li key={item.title} className="relative border-t-2 border-ink/15">
                {i === active && <span key={`${active}-${mode === "picked"}`} onAnimationEnd={() => go((i + 1) % N)} style={playState} className={`absolute inset-x-0 -top-0.5 h-0.5 origin-left bg-forest ${mode === "picked" ? "" : "step-timer"}`} aria-hidden />}
                <button type="button" aria-pressed={i === active} onClick={() => { setMode("picked"); go(i); }} className="group flex w-full gap-4 py-4 text-left md:py-5">
                  <span className={`money font-display text-xl font-bold md:text-2xl ${i === active ? "text-forest" : "text-moss"}`}>{i + 1}</span>
                  <span>
                    <span className={`block font-display text-xl font-bold tracking-tight md:text-2xl ${i === active ? "text-forest" : "group-hover:text-forest"}`}>{item.title}</span>
                    <span className="mt-1 block text-moss">{item.text}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <button type="button" onClick={() => setMode(mode === "auto" ? "paused" : "auto")} className="press mt-4 min-h-11 rounded-full border-2 border-forest px-5 text-sm font-bold text-forest hover:bg-forest hover:text-white motion-reduce:hidden">{mode === "auto" ? "Pause" : "Play"}</button>
        </div>
      </div>
    </section>
  );
}
