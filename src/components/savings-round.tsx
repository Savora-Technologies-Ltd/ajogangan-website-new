"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { round } from "@/content/site";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const N = round.members.length;
const naira = (n: number) => `₦${n.toLocaleString("en-NG")}`;
const POT = N * round.contribution;
const RADIUS = 41;
const PINNED = "(min-height: 780px), (min-width: 768px) and (min-height: 620px)";
const spot = (i: number) => {
  const angle = (i / N) * Math.PI * 2;
  return { x: 50 + Math.sin(angle) * RADIUS, y: 50 - Math.cos(angle) * RADIUS };
};

/** The receiver pays first, one other member always pays last. */
const lateMember = (receiver: number) => (receiver + 2 + (receiver % 3) * 2) % N;
function payingOrder(receiver: number) {
  const late = lateMember(receiver);
  const rest = Array.from({ length: N }, (_, i) => (receiver + i) % N).filter((i) => i !== late);
  return [...rest, late];
}

type Role = keyof typeof round.organiserOptions;

export function SavingsRound() {
  const root = useRef<HTMLDivElement>(null);
  const chip = useRef<HTMLDivElement>(null);
  const [receiver, setReceiver] = useState(0);
  const [paid, setPaid] = useState(0);
  const [sent, setSent] = useState(false);
  const [role, setRole] = useState<Role>("slot");
  const [engaged, setEngaged] = useState(false); // once someone taps, scrolling stops driving the demo
  const engagedRef = useRef(false);
  const motion = useRef<gsap.core.Animation | null>(null); // the one animation started by a tap

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ moving: "(prefers-reduced-motion: no-preference)", pinned: PINNED, still: "(prefers-reduced-motion: reduce)" }, (context) => {
        const { moving, pinned } = context.conditions as Record<string, boolean>;
        const show = (count: number) => { if (!engagedRef.current) setPaid(Math.max(0, Math.min(N - 1, count))); };
        if (!moving) return show(N - 1);
        ScrollTrigger.create({
          // On short screens the section scrolls normally and fills up as the ring comes into view.
          ...(pinned ? { trigger: ".round-track", start: "top top", end: "bottom bottom" } : { trigger: ".round-ring", start: "top 75%", end: "center 45%" }),
          onUpdate: ({ progress }) => show(Math.floor(progress * 1.2 * N)),
        });
      });
      return () => { motion.current?.kill(); };
    },
    { scope: root },
  );

  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const takeOver = () => { engagedRef.current = true; setEngaged(true); };

  const collect = (next: number) => {
    takeOver();
    motion.current?.kill();
    setReceiver(next);
    setSent(false);
    if (calm()) return setPaid(N - 1);
    const counter = { n: 0 };
    setPaid(0);
    motion.current = gsap.to(counter, { n: N - 1, duration: 2.4, ease: "none", onUpdate: () => setPaid(Math.floor(counter.n + 0.001)) });
  };

  const payLast = () => {
    motion.current?.kill();
    takeOver();
    setPaid(N);
    const stage = chip.current?.parentElement;
    if (calm() || !chip.current || !stage) return setSent(true);
    const target = spot(receiver);
    const size = stage.clientWidth / 100;
    motion.current = gsap.timeline({ onComplete: () => setSent(true) })
      .set(chip.current, { autoAlpha: 1, x: 0, y: 0, scale: 1 }, 0.45)
      .to(chip.current, { x: (target.x - 50) * size, y: (target.y - 50) * size, scale: 0.7, duration: 0.9, ease: "power2.inOut" })
      .to(chip.current, { autoAlpha: 0, duration: 0.2 });
  };

  const order = payingOrder(receiver);
  const hasPaid = new Set(order.slice(0, paid));
  const name = round.members[receiver];
  const late = round.members[lateMember(receiver)];
  const lastRound = receiver === N - 1;
  const status = sent
    ? { title: `${name} receives ${naira(POT)}`, text: lastRound ? "Everyone has had their turn, so this Ajo is complete." : `The turn now moves to ${round.members[receiver + 1]}.` }
    : paid === N
      ? { title: "Everyone has paid", text: `The full pot is on its way to ${name}.` }
      : paid === N - 1
        ? { title: `The payout is waiting for ${late}`, text: `9 of 10 have paid. The pot is held until ${late}’s contribution comes in.` }
        : { title: `${paid} of ${N} have paid`, text: `It is ${name}’s turn to receive, and ${name} still contributes like everyone else.` };

  const action = "flex h-12 items-center rounded-full bg-lime px-6 font-semibold text-ink hover:bg-white aria-disabled:bg-white/15 aria-disabled:text-white/90";

  return (
    <section id="how-it-works" ref={root} className="on-forest bg-forest text-white">
      <div className="round-track">
        <div className="round-stage flex items-center pb-4 pt-22 md:pb-10 md:pt-24">
          <div className="wrap grid items-center gap-x-16 gap-y-4 md:grid-cols-2">
            <div className="md:self-end">
              <h2 className="headline">{round.headline}</h2>
              <p className="mt-3 max-w-md text-[0.9375rem] text-mist md:mt-5 md:text-lg">{round.text}</p>
            </div>

            <div className="round-ring relative mx-auto w-[min(100%,40svh,34rem)] min-w-72 md:row-span-2 md:w-[min(100%,72svh)]">
              <div className="relative aspect-square">
                <div className="absolute inset-[9%] rounded-full border border-mist/30" aria-hidden />
                <ol aria-label={`Round ${receiver + 1}: members and payments`}>
                  {round.members.map((member, i) => {
                    const { x, y } = spot(i);
                    const isReceiver = i === receiver;
                    const done = hasPaid.has(i);
                    return (
                      <li key={member} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
                        <span className={`relative grid size-13 place-items-center rounded-full border-2 text-[0.6875rem] font-semibold transition-colors duration-300 md:size-18 md:text-sm ${isReceiver ? "border-lime bg-lime text-ink" : done ? "border-mist bg-mist text-ink" : "border-dashed border-mist/70 bg-forest text-white"}`}>
                          {member}
                          <span className={`absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-white text-forest transition-transform duration-300 md:size-6 ${done ? "scale-100" : "scale-0"}`} aria-hidden>
                            <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m3 8.5 3.2 3L13 4.5" /></svg>
                          </span>
                          {role === "slot" && i === 1 && <span className="absolute -bottom-2.5 rounded-full bg-white px-1.5 py-0.5 text-[0.6875rem] leading-none text-forest">Organiser</span>}
                        </span>
                        <span className="sr-only">{isReceiver ? ", receiving this round" : ""}{done ? ", paid" : ", not paid yet"}</span>
                      </li>
                    );
                  })}
                </ol>
                <div className="absolute inset-[27%] grid place-content-center text-center">
                  <p className="text-xs text-mist md:text-sm">{sent ? "Paid out" : "In the pot"}</p>
                  <p className="money text-xl font-semibold tracking-tight md:text-4xl">{naira(sent ? POT : paid * round.contribution)}</p>
                  {role === "manage" && <p className="mx-auto mt-1.5 rounded-full bg-white px-2 py-1 text-[0.6875rem] font-semibold leading-none text-forest md:text-xs">Organiser manages</p>}
                </div>
                <div ref={chip} className="invisible absolute inset-0 m-auto grid h-10 w-28 place-items-center rounded-full bg-lime text-sm font-bold text-ink" aria-hidden>{naira(POT)}</div>
              </div>
            </div>

            <div className="md:self-start">
              <div aria-live={engaged ? "polite" : "off"} className="min-h-[5.75rem] md:min-h-28">
                <p className="font-display text-xl font-semibold md:text-3xl">{status.title}</p>
                <p className="mt-1 max-w-md text-[0.9375rem] text-mist md:mt-2 md:text-lg">{status.text}</p>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-4 md:mt-4">
                {sent ? (
                  <button type="button" className={action} onClick={() => collect(lastRound ? 0 : receiver + 1)}>{lastRound ? "Start again" : `Start round ${receiver + 2}`}</button>
                ) : (
                  <button type="button" className={action} aria-disabled={paid !== N - 1} onClick={() => paid === N - 1 && payLast()}>
                    {paid < N - 1 ? "Collecting contributions" : `Mark ${late} as paid`}
                  </button>
                )}
                <fieldset className="flex items-center gap-1 text-sm">
                  <legend className="sr-only">{round.organiserQuestion}</legend>
                  <span className="mr-1 hidden text-mist lg:inline" aria-hidden>{round.organiserQuestion}</span>
                  {(Object.keys(round.organiserOptions) as Role[]).map((key) => (
                    <label key={key} className="cursor-pointer rounded-full border border-transparent px-3 py-2.5 has-checked:border-mist has-focus-visible:outline-3 has-focus-visible:outline-lime">
                      <input type="radio" name="organiser" value={key} checked={role === key} onChange={() => setRole(key)} className="sr-only" />
                      {round.organiserOptions[key]}
                    </label>
                  ))}
                </fieldset>
              </div>
              <p className="mt-3 text-xs text-mist">{round.exampleNote}</p>
            </div>
          </div>
        </div>
      </div>
      <dl className="wrap grid gap-x-10 gap-y-8 border-t border-mist/25 pb-20 pt-12 sm:grid-cols-2 lg:grid-cols-4">
        {round.rules.map((rule) => (
          <div key={rule.title}>
            <dt className="font-display text-xl font-semibold">{rule.title}</dt>
            <dd className="mt-2 text-mist">{rule.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
