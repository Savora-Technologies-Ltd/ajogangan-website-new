"use client";

import { useEffect, useState } from "react";
import { countdown } from "@/content/site";

const two = (n: number) => String(n).padStart(2, "0");

/** Counts by the server's clock, so a visitor whose own clock is wrong still sees the right time. */
export function Countdown({ opensAt, serverNow, children }: { opensAt: number; serverNow: number; children: React.ReactNode }) {
  const [left, setLeft] = useState(opensAt - serverNow);

  useEffect(() => {
    const [visit] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    const arrived = performance.timeOrigin + (visit?.responseStart ?? performance.now());
    const ahead = serverNow - arrived;
    let timer: number;
    const tick = () => {
      const now = opensAt - (Date.now() + ahead);
      setLeft(now);
      if (now > 0) timer = window.setTimeout(tick, now % 1000 || 1000);
      // Someone may be filling in the form at midnight, so wait for it to close. The spread keeps visitors from all reloading at once.
      else if (document.querySelector("dialog[open]")) timer = window.setTimeout(tick, 1000);
      else timer = window.setTimeout(() => location.reload(), 1000 + Math.random() * 2000);
    };
    tick();
    return () => clearTimeout(timer);
  }, [opensAt, serverNow]);

  const seconds = Math.max(0, Math.ceil(left / 1000));
  const days = Math.floor(seconds / 86400);
  const units = [
    ...(days ? [{ label: days === 1 ? "Day" : "Days", value: days }] : []),
    { label: "Hours", value: Math.floor(seconds / 3600) % 24 },
    { label: "Minutes", value: Math.floor(seconds / 60) % 60 },
    { label: "Seconds", value: seconds % 60 },
  ];
  const woven = seconds ? (60 - (seconds % 60 || 60)) / 60 + 1 / 60 : 1;

  return (
    <>
      <div className="wrap flex flex-1 flex-col justify-center py-8 short:py-5">
        <h1 className="settle max-w-[14em] text-4xl font-bold leading-none tracking-[-0.022em] md:text-6xl short:text-3xl md:short:text-5xl">{countdown.headline}</h1>
        <div role="timer" aria-label={countdown.text} className="mt-8 md:mt-10 short:mt-6">
          <div className="countdown font-display font-bold leading-none tracking-normal text-forest" style={{ "--units": units.length } as React.CSSProperties} aria-hidden>
            {units.map(({ label, value }) => (
              <div key={label.slice(0, 3)}>
                <div className="flex leading-[0.86]">
                  {[...two(value)].map((digit, i) => <span key={i} className="countdown-digit"><span key={digit}>{digit}</span></span>)}
                </div>
                <p className="mt-3 pl-1 font-sans text-sm font-medium leading-5 text-moss md:mt-5 md:text-lg">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-col items-start gap-5 md:mt-10 short:mt-5 md:flex-row md:items-center md:justify-between md:gap-10">
          <p className="max-w-[34ch] text-balance text-lg text-ink md:text-xl">{seconds ? countdown.text : countdown.opening}</p>
          {children}
        </div>
      </div>
      <div className="h-20 bg-fog md:h-32 short:h-14" aria-hidden><div className="loom cloth h-full" style={{ "--woven": woven } as React.CSSProperties} /></div>
    </>
  );
}
