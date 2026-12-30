"use client";

import { Fragment, useEffect, useState } from "react";
import { countdown } from "@/content/site";
import { Fireworks } from "./fireworks";

const two = (n: number) => String(n).padStart(2, "0");

/** Counts by the server's clock, so a visitor whose own clock is wrong still sees the right time. */
export function Countdown({ startedAt, opensAt, serverNow, app, children }: { startedAt: number; opensAt: number; serverNow: number; app: React.ReactNode; children: React.ReactNode }) {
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
  const woven = Math.min(1, Math.max(0, 1 - left / (opensAt - startedAt)));

  return (
    <>
      <Fireworks finale={seconds <= 10} />
      <div className="wrap flex flex-1 flex-col items-center text-center">
        <h1 className="settle mt-7 text-4xl font-bold leading-none tracking-[-0.022em] text-balance md:mt-10 md:text-5xl wide:mt-8 xl:text-6xl short:mt-4 md:short:text-4xl">{countdown.headline}</h1>
        <div role="timer" aria-label={countdown.text} className="mt-7 md:mt-10 wide:mt-8 short:mt-6">
          <div className="countdown font-display font-bold leading-none tracking-normal text-forest" style={{ "--units": units.length } as React.CSSProperties} aria-hidden>
            {units.map(({ label, value }, n) => (
              <Fragment key={label.slice(0, 3)}>
                {n > 0 && <span className="countdown-colon">:</span>}
                <div>
                  <div className="flex leading-[0.86]">
                    {[...two(value)].map((digit, i) => <span key={i} className="countdown-digit"><span key={digit}>{digit}</span></span>)}
                  </div>
                  <p className="mt-3 font-sans text-sm font-medium leading-5 text-moss md:text-base">{label}</p>
                </div>
              </Fragment>
            ))}
          </div>
        </div>
        <p className="mb-5 mt-7 text-balance text-lg text-ink md:mt-10 lg:text-xl wide:mt-6 short:mb-4 short:mt-4">{seconds ? countdown.text : countdown.opening}</p>
        {children}
        <div className="mt-auto w-full pt-10 wide:pt-8 short:pt-5">{app}</div>
      </div>
      <div className="relative h-7 bg-fog md:h-10 short:h-6" style={{ "--woven": woven } as React.CSSProperties} aria-hidden>
        <div className="loom cloth relative h-full" />
        <div className="loom-edge" />
      </div>
    </>
  );
}
