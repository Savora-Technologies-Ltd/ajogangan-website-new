import { articles } from "@/content/articles";
import { Crowd, type Person } from "./face";

// Drawn covers, in place of the stock photos on the old site.
const looks: { box: string; people: Person[] }[] = [
  { box: "bg-lime", people: ["amaka", "dayo", "halima"] },
  { box: "bg-mist", people: ["efe", "ife"] },
  { box: "bg-forest-mid", people: ["jide", "sade", "gozie"] },
];

export function ArticleCover({ slug, className = "" }: { slug: string; className?: string }) {
  const { box, people } = looks[Math.max(0, articles.findIndex((a) => a.slug === slug)) % looks.length];
  return (
    <div className={`flex flex-col overflow-hidden rounded-3xl ${box} ${className}`}>
      <div className="cloth h-1/6 shrink-0" aria-hidden />
      <Crowd people={people} className="cover mt-auto px-6 *:max-w-52 *:translate-y-[8%]" />
    </div>
  );
}

export function ArticleDate({ date }: { date: string }) {
  return <time dateTime={date} className="text-moss">{new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time>;
}
