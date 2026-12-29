/* eslint-disable @next/next/no-img-element -- two ready-made sizes, so no resizing service is needed */
export type Person = "amaka" | "bayo" | "chidi" | "dayo" | "efe" | "funmi" | "gozie" | "halima" | "ife" | "jide" | "sade" | "tobi";

/** Mostly greys, with a few brand colours among them. Each lets the hair, headwear and clothes stand out. */
export const ground: Record<Person, string> = {
  amaka: "bg-lime", bayo: "bg-fog", chidi: "bg-stone", dayo: "bg-stone", efe: "bg-fog", funmi: "bg-ink",
  gozie: "bg-forest", halima: "bg-fog", ife: "bg-stone", jide: "bg-lime", sade: "bg-stone", tobi: "bg-fog",
};
export const asPerson = (name: string) => name.toLowerCase() as Person;

/** An AI-generated portrait of an invented person, cut out so it can sit on any ground. Always decorative, and never a customer. */
export function Face({ person, className = "", lazy = true, small = false }: { person: Person; className?: string; lazy?: boolean; small?: boolean }) {
  return <img src={`/art/people/${person}${small ? "-small" : ""}.webp`} alt="" width={200} height={200} loading={lazy ? "lazy" : "eager"} className={className} />;
}

/** Two rows of people for the download section. The back row uses the taller cut-outs. */
export function Gathering() {
  return (
    <div className="overflow-clip" data-reveal aria-hidden>
      <div className="people flex justify-center px-[7%]">
        {(["bayo", "halima", "dayo"] as const).map((person) => (
          <img key={person} src={`/art/people/${person}-tall.webp`} alt="" width={200} height={300} loading="lazy" className="-mx-[1%] w-0 min-w-0 flex-1" />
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
