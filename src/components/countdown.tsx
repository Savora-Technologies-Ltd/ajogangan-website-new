"use client";

import { Fragment, useEffect, useState } from "react";
import { countdown } from "@/content/site";

const two = (n: number) => String(n).padStart(2, "0");

/** Counts by the server's clock, so a visitor whose own clock is wrong still sees the right time. */
export function Countdown({ startedAt, opensAt, serverNow, phones, children }: { startedAt: number; opensAt: number; serverNow: number; phones: React.ReactNode; children: React.ReactNode }) {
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
      // Spread out, so visitors do not all reload at once.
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
      <div className="wrap flex flex-1 flex-col">
        <h1 className="settle mt-7 text-4xl font-bold leading-none tracking-[-0.022em] md:mt-10 md:text-5xl xl:text-6xl short:mt-4 md:short:text-4xl">{countdown.headline}</h1>
        <div role="timer" aria-label={countdown.text} className="mt-7 md:mt-10 short:mt-6">
          <div className="countdown font-display font-bold leading-none tracking-normal text-forest" style={{ "--units": units.length } as React.CSSProperties} aria-hidden>
            {units.map(({ label, value }, n) => (
              <Fragment key={label.slice(0, 3)}>
                {n > 0 && <span className="countdown-colon">:</span>}
                <div>
                  <div className="flex leading-[0.86]">
                    {[...two(value)].map((digit, i) => <span key={i} className="countdown-digit"><span key={digit}>{digit}</span></span>)}
                  </div>
                  <p className="mt-3 pl-1 font-sans text-sm font-medium leading-5 text-moss md:mt-4 md:text-base">{label}</p>
                </div>
              </Fragment>
            ))}
          </div>
        </div>
        <div className="flex flex-1 flex-col justify-between gap-8 pt-7 md:pt-10 wide:flex-row wide:items-end wide:gap-6 wide:pt-6 short:pt-5">
          <div className="wide:self-center wide:pb-8 wide:short:pb-4">
            <p className="mb-5 max-w-[34ch] text-balance text-lg text-ink md:mb-7 lg:text-xl">{seconds ? countdown.text : countdown.opening}</p>
            {children}
          </div>
          {phones}
        </div>
      </div>
      <div className="relative h-7 bg-fog md:h-10 short:h-6" style={{ "--woven": woven } as React.CSSProperties} aria-hidden>
        <div className="loom cloth relative h-full" />
        <div className="loom-edge" />
      </div>
    </>
  );
}
