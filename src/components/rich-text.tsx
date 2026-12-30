import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { Photo as PhotoData, Post } from "@/lib/posts";
import { Photo } from "./photo";
import { Prose, proseStyles as styles } from "./prose";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className={styles.p}>{children}</p>,
    h2: ({ children }) => <h2 className={styles.h2}>{children}</h2>,
    h3: ({ children }) => <h3 className="mb-2 mt-8 text-xl font-semibold tracking-tight md:text-2xl">{children}</h3>,
  },
  list: {
    bullet: ({ children }) => <ul className={styles.ul}>{children}</ul>,
    number: ({ children }) => <ol className={styles.ul.replace("list-disc", "list-decimal")}>{children}</ol>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
    link: ({ children, value }) => <a href={value?.href} className="text-forest underline underline-offset-4">{children}</a>,
  },
  types: {
    image: ({ value }: { value: PhotoData }) => (value.url ? <Photo photo={value} sizes="(min-width: 768px) 44rem, 92vw" className="my-8 h-auto w-full rounded-2xl" /> : null),
  },
};

/** An article's text, whichever of the two places it came from. */
export function ArticleBody({ body }: { body: Post["body"] }) {
  if (typeof body === "string") return <Prose text={body} />;
  return <div className={styles.wrap}><PortableText value={body} components={components} /></div>;
}
