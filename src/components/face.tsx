/* eslint-disable @next/next/no-img-element -- ready-made sizes, so no resizing service is needed */
export type Person = "amaka" | "bayo" | "chidi" | "dayo" | "efe" | "funmi" | "gozie" | "halima" | "ife" | "jide" | "sade" | "tobi";

/** Mostly greys, with a few brand colours among them. Each lets the hair, headwear and clothes stand out. */
export const ground: Record<Person, string> = {
  amaka: "bg-lime", bayo: "bg-fog", chidi: "bg-stone", dayo: "bg-stone", efe: "bg-fog", funmi: "bg-ink",
  gozie: "bg-forest", halima: "bg-fog", ife: "bg-stone", jide: "bg-lime", sade: "bg-stone", tobi: "bg-fog",
};
export const asPerson = (name: string) => name.toLowerCase() as Person;

/** An AI-generated portrait of an invented person, cut out so it can sit on any ground. Always decorative, and never a customer.
 *  `sizes` is how wide it is shown, so the browser can fetch the smallest file that stays sharp. */
export function Face({ person, className = "", lazy = true, sizes = "(min-width: 768px) 208px, 43vw" }: { person: Person; className?: string; lazy?: boolean; sizes?: string }) {
  const file = `/art/people/${person}`;
  const srcSet = [96, 160, 240, 320].map((w) => `${file}-${w}.webp ${w}w`).join(", ") + `, ${file}.webp 480w`;
  return <img src={`${file}-240.webp`} srcSet={srcSet} sizes={sizes} alt="" width={200} height={200} loading={lazy ? "lazy" : "eager"} className={className} />;
}

/** Two rows of people for the download section. The back row uses the taller cut-outs. */
export function Gathering() {
  return (
    <div className="overflow-clip" data-reveal aria-hidden>
      <div className="people flex justify-center px-[7%]">
        {(["bayo", "halima", "dayo"] as const).map((person) => (
          <img key={person} src={`/art/people/${person}-tall-240.webp`} srcSet={`/art/people/${person}-tall-240.webp 240w, /art/people/${person}-tall.webp 480w`} sizes="(min-width: 1024px) 201px, 28vw" alt="" width={200} height={300} loading="lazy" className="-mx-[1%] w-0 min-w-0 flex-1" />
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
