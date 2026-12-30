import { hero, round } from "@/content/site";
import { asPerson, Face, ground } from "./face";

/** The members of one Ajo as a wall of faces, with the pot they fill among them. */
export function HeroWall({ className = "" }: { className?: string }) {
  const tiles = round.members.map((name, i) => {
    const person = asPerson(name);
    return (
      <div key={name} className={`greet relative overflow-hidden ${ground[person]}`} style={{ "--turn": i } as React.CSSProperties}>
        <Face person={person} lazy={false} sizes="(min-width: 64rem) and (min-aspect-ratio: 6/5) 15.4vw, 25vw" className="pay-face absolute inset-0 size-full object-cover object-top" />
        <span className="pay-tick absolute right-[7%] top-[7%] grid size-6 place-items-center rounded-full bg-white text-forest shadow-sm md:size-9">
          <svg viewBox="0 0 16 16" className="size-3.5 md:size-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m3 8.5 3.2 3L13 4.5" /></svg>
        </span>
      </div>
    );
  });
  const pot = (
    <div key="pot" className="col-span-2 flex flex-col justify-between bg-white px-3.5 py-2.5 text-ink md:px-5 md:py-3 wide:p-6 wide:short:p-3">
      <p className="text-sm font-medium wide:text-lg wide:short:text-sm">{hero.pot.label}</p>
      <div>
        <p className="pot-amount money font-sans text-[clamp(1.75rem,7.4vw,2.75rem)] font-bold leading-none tracking-[-0.04em] text-forest wide:text-[clamp(2.75rem,4.3vw,5.5rem)] wide:short:text-4xl" />
        <p className="mt-1 text-xs font-medium md:text-sm wide:mt-3 wide:text-base wide:short:mt-1 wide:short:text-sm">{hero.pot.turn}</p>
      </div>
      <p className="text-[0.6875rem] leading-snug text-moss md:text-xs">{hero.pot.note}</p>
    </div>
  );
  return (
    <div role="img" aria-label={hero.sceneDescription} className={`grid grid-cols-4 grid-rows-3 wide:grid-cols-3 wide:grid-rows-4 ${className}`}>
      {[...tiles.slice(0, 4), pot, ...tiles.slice(4)]}
    </div>
  );
}
