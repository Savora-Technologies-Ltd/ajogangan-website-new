import { articles } from "@/content/articles";
import { CircleMark } from "./circle-mark";

// Drawn covers in the brand's circle motif, in place of the stock photos on the old site.
const looks = [
  { box: "bg-forest", count: 10, active: 2, base: "#0b6d57", centre: "#c2dcd0" },
  { box: "bg-mist", count: 5, active: 1, base: "#005f4b", centre: undefined },
  { box: "bg-mist-soft", count: 7, active: 4, base: "#c2dcd0", centre: "#005f4b" },
];

export function ArticleCover({ slug, className = "" }: { slug: string; className?: string }) {
  const { box, ...circle } = looks[Math.max(0, articles.findIndex((a) => a.slug === slug)) % looks.length];
  return <div className={`grid place-items-center overflow-hidden rounded-[2rem] ${box} ${className}`}><CircleMark {...circle} className="h-full max-h-96 w-auto max-w-full p-4" /></div>;
}

export function ArticleDate({ date }: { date: string }) {
  return <time dateTime={date} className="text-moss">{new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time>;
}
