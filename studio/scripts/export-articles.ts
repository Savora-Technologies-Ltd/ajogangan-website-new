/** One-off: turns src/content/articles.ts into a file that `sanity datasets import` accepts. Prints to the screen. */
import { articles } from "../../src/content/articles.ts";

for (const [i, { slug, title, description, published, modified, body }] of articles.entries()) {
  let n = 0;
  const key = () => `k${n++}`;
  const block = (text: string, style = "normal", listItem?: string) => ({
    _type: "block", _key: key(), style, markDefs: [], ...(listItem && { listItem, level: 1 }),
    children: text.split("**").map((part, i) => ({ _type: "span", _key: key(), text: part, marks: i % 2 ? ["strong"] : [] })).filter((span) => span.text),
  });
  const blocks = body.trim().split(/\n{2,}/).flatMap((part) => {
    if (part.startsWith("## ")) return [block(part.slice(3), "h2")];
    if (part.startsWith("- ")) return part.split("\n").map((line) => block(line.slice(2), "normal", "bullet"));
    return [block(part)];
  });
  console.log(JSON.stringify({ _id: `article-${slug}`, _type: "post", _createdAt: `${published}T12:00:${String(59 - i).padStart(2, "0")}Z`, title, slug: { _type: "slug", current: slug }, description, published, updated: modified, body: blocks }));
}
