"use client";

import { useRef, useState } from "react";
import { appScreens } from "@/content/site";
import { AppScreen, PhoneFrame } from "./phone";

const { items } = appScreens;
const N = items.length;
const PLACES = ["centre", "right", "back", "left"]; // how far a phone is behind the active one, going round

/** A ring of phones with one in the centre. Only that one scrolls: on hover, or once by itself on touch screens. Without JavaScript it is a row to swipe through. */
export function AppScreens() {
  const [active, setActive] = useState(0);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const turn = (by: number) => setActive((i) => (i + by + N) % N);

  return (
    <section className="flex min-h-svh flex-col overflow-clip bg-fog pb-5 pt-22 md:pt-26 lg:pb-7">
      <div className="wrap flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <h2 className="headline">{appScreens.headline.map((line) => <span key={line} className="block lg:inline">{line} </span>)}</h2>
        <p className="max-w-[24rem] text-moss md:text-lg">{appScreens.text}</p>
      </div>
      <div className="phones relative mt-5 flex lg:mt-6 flex-1 flex-col justify-center" data-reveal role="group" aria-label="App screens">
        <ul
          className="phone-ring"
          onPointerDown={(event) => { swipe.current = { x: event.clientX, y: event.clientY }; }}
          onPointerUp={(event) => {
            const from = swipe.current;
            swipe.current = null;
            if (!from) return;
            const dx = event.clientX - from.x;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(event.clientY - from.y)) return turn(dx < 0 ? 1 : -1);
            const place = (event.target as Element).closest("li")?.dataset.place;
            if (Math.abs(dx) < 10 && (place === "left" || place === "right")) turn(place === "right" ? 1 : -1);
          }}
          onDragStart={(event) => event.preventDefault()}
          onPointerCancel={() => { swipe.current = null; }}
        >
          {items.map((item, i) => (
            <li key={item.title} data-place={PLACES[(i - active + N) % N]}>
              <div className="phone-seat">
                <div className="phone-enter"><PhoneFrame><AppScreen screen={item.screen} className="screen-hover" sizes="(min-width: 1024px) 290px, 60vw" /></PhoneFrame></div>
              </div>
              <div className="phone-caption">
                <h3 className="text-2xl font-bold leading-tight tracking-tight">{item.title}</h3>
                <p className="mt-1.5 text-moss">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="js-only mt-4 flex items-center justify-center gap-5 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-4 lg:mx-auto lg:mt-0 lg:w-[34rem] lg:justify-between lg:*:pointer-events-auto">
          <Arrow label="Previous screen" onClick={() => turn(-1)} d="M15 5l-7 7 7 7" />
          <p className="money min-w-12 text-center font-bold text-moss lg:sr-only" aria-live="polite"><span className="sr-only">{items[active].title}, </span>{active + 1} / {N}</p>
          <Arrow label="Next screen" onClick={() => turn(1)} d="M9 5l7 7-7 7" />
        </div>
      </div>
    </section>
  );
}

function Arrow({ label, d, onClick }: { label: string; d: string; onClick: () => void }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="press grid size-12 place-items-center rounded-full border-2 border-forest text-forest hover:bg-forest hover:text-white">
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
    </button>
  );
}
