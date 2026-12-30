import Link from "next/link";
import { ArticleCover, ArticleDate } from "@/components/article-cover";
import { insights } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { getPosts } from "@/lib/posts";

/** Looks for new posts at most once a minute. */
export const revalidate = 60;

export const metadata = pageMetadata("/insights/", "Insights", "Guides to Ajo: how Nigeria’s rotating savings tradition works, its benefits, and how to choose the right group.");

export default async function Insights() {
  const posts = await getPosts();
  return (
    <section className="wrap pb-20 pt-16 md:pb-28 md:pt-24">
      <h1 className="headline">{insights.headline}</h1>
      <p className="mt-4 text-lg text-moss">{insights.text}</p>
      <ul className="mt-12 grid gap-x-6 gap-y-14 md:mt-16 md:grid-cols-2">
        {posts.map((article, i) => (
          <li key={article.slug} className={i === 0 ? "md:col-span-2" : ""}>
            <article className={`group relative ${i === 0 ? "grid gap-6 md:grid-cols-2 md:items-center md:gap-12" : ""}`}>
              <ArticleCover post={article} className={i === 0 ? "h-72 md:h-96" : "mb-6 h-72"} />
              <div>
                <h2 className={`font-bold leading-[1.08] tracking-tight ${i === 0 ? "text-3xl md:text-5xl" : "text-2xl md:text-3xl"}`}>
                  <Link href={`/${article.slug}/`} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline group-hover:decoration-2">{article.title}</Link>
                </h2>
                <p className="mb-3 mt-3 max-w-[60ch] text-lg text-moss">{article.description}</p>
                <ArticleDate date={article.published} />
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
