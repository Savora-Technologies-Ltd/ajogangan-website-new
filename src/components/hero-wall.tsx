import { hero, round } from "@/content/site";
import { asPerson, dreamers, Face, ground } from "./face";

/** The members of one Ajo as a wall of faces, with the pot they fill among them. */
export function HeroWall({ className = "" }: { className?: string }) {
  const tiles = round.members.map((name, i) => {
    const person = asPerson(name);
    return (
      <div key={name} className={`greet relative overflow-hidden max-lg:aspect-square ${ground[person]}`} style={{ "--turn": i } as React.CSSProperties}>
        <Face person={person} lazy={false} className="pay-face absolute inset-0 size-full object-contain object-bottom" />
        <Face person={person} look="blink" lazy={false} className={`pay-blink ${dreamers.includes(person) ? "[--blink:1s]" : ""} pointer-events-none absolute inset-0 size-full object-contain object-bottom opacity-0`} />
        <span className="pay-tick absolute right-[7%] top-[7%] grid size-6 place-items-center rounded-full bg-white text-forest shadow-sm md:size-9">
          <svg viewBox="0 0 16 16" className="size-3.5 md:size-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m3 8.5 3.2 3L13 4.5" /></svg>
        </span>
      </div>
    );
  });
  const pot = (
    <div key="pot" className="col-span-2 flex flex-col justify-between bg-white p-3.5 text-ink md:p-6">
      <p className="text-sm font-medium md:text-lg">{hero.pot.label}</p>
      <div>
        <p className="pot-amount money font-sans text-[clamp(1.75rem,7.4vw,4rem)] font-bold leading-none tracking-[-0.04em] text-forest lg:text-[clamp(2.75rem,4.3vw,4.25rem)]" />
        <p className="mt-1.5 text-xs font-medium md:mt-3 md:text-base">{hero.pot.turn}</p>
      </div>
      <p className="text-xs text-moss max-md:hidden">{hero.pot.note}</p>
    </div>
  );
  return (
    <div role="img" aria-label={hero.sceneDescription} className={`grid grid-cols-4 lg:grid-cols-3 lg:grid-rows-4 ${className}`}>
      {[...tiles.slice(0, 4), pot, ...tiles.slice(4)]}
    </div>
  );
}
