import type { Post } from "@/lib/posts";
import { Crowd, type Person } from "./face";
import { Photo } from "./photo";

// The website's own artwork, for posts without a cover photo.
const looks: { box: string; people: Person[] }[] = [
  { box: "bg-lime", people: ["jide", "sade", "gozie"] },
  { box: "bg-fog", people: ["efe", "ife"] },
  { box: "bg-stone", people: ["amaka", "dayo", "halima"] },
];

/** `alt` is left empty in lists, where the title beside it already says what the post is. */
export function ArticleCover({ post, className = "", main = false }: { post: Post; className?: string; main?: boolean }) {
  if (post.cover)
    return (
      <div className={`overflow-hidden rounded-3xl bg-stone ${className}`}>
        <Photo photo={post.cover} alt={main ? undefined : ""} lazy={!main} sizes={main ? "(min-width: 1280px) 76rem, 92vw" : "(min-width: 768px) 46vw, 92vw"} className="size-full object-cover" />
      </div>
    );
  const { box, people } = looks[post.number % looks.length];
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
