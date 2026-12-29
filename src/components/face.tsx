/* eslint-disable @next/next/no-img-element -- small SVG files that need no resizing */
export type Person = "amaka" | "bayo" | "chidi" | "dayo" | "efe" | "funmi" | "gozie" | "halima" | "ife" | "jide" | "sade" | "tobi";

/** Mostly greys, with a few brand colours among them. Each lets the hair, headwear and clothes stand out. */
export const ground: Record<Person, string> = {
  amaka: "bg-lime", bayo: "bg-fog", chidi: "bg-stone", dayo: "bg-stone", efe: "bg-fog", funmi: "bg-ink",
  gozie: "bg-forest", halima: "bg-fog", ife: "bg-stone", jide: "bg-lime", sade: "bg-stone", tobi: "bg-fog",
};
/** Drawn with their eyes closed, so instead of blinking they look up for a moment. */
export const dreamers: Person[] = ["amaka", "dayo", "jide"];
export const asPerson = (name: string) => name.toLowerCase() as Person;

/** An invented character, always decorative: the name beside it carries the meaning. */
export function Face({ person, className = "", lazy = true, look }: { person: Person; className?: string; lazy?: boolean; look?: "blink" }) {
  return <img src={`/art/faces/${person}${look ? `-${look}` : ""}.svg`} alt="" width={200} height={200} loading={lazy ? "lazy" : "eager"} fetchPriority={look ? "low" : undefined} className={className} />;
}

/** Two rows of people for the download section. The back row uses the taller drawings. */
export function Gathering() {
  return (
    <div className="overflow-clip" data-reveal aria-hidden>
      <div className="people flex justify-center px-[7%]">
        {(["bayo", "halima", "dayo"] as const).map((person) => (
          <img key={person} src={`/art/faces/${person}-tall.svg`} alt="" width={200} height={300} loading="lazy" className="-mx-[1%] w-0 min-w-0 flex-1" />
        ))}
      </div>
      <Crowd people={["amaka", "jide", "sade", "tobi"]} className="people-front relative -mt-[29.5%]" />
    </div>
  );
}

export function Crowd({ people, className = "" }: { people: Person[]; className?: string }) {
  return (
    <div className={`people flex items-end justify-center overflow-hidden ${className}`} aria-hidden>
      {people.map((person, i) => <Face key={person} person={person} className={`-mx-[2%] w-0 min-w-0 flex-1 ${i % 2 ? "relative z-10 translate-y-[7%]" : ""}`} />)}
    </div>
  );
}
