import { notFound } from "next/navigation";
import Link from "next/link";
import { ArticleCover, ArticleDate } from "@/components/article-cover";
import { DownloadSection } from "@/components/download-section";
import { ArticleBody } from "@/components/rich-text";
import { site } from "@/content/site";
import { jsonLd, pageMetadata } from "@/lib/metadata";
import { getPosts, photoUrl } from "@/lib/posts";

/** Articles live at the top level (/what-is-ajo.../) to keep their WordPress addresses. */
export const revalidate = 60;
export const generateStaticParams = async () => (await getPosts()).map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return (await getPosts()).find((article) => article.slug === slug) ?? notFound();
};

export async function generateMetadata(props: Props) {
  const article = await find(props);
  const image = article.cover && { url: photoUrl(article.cover, "w=1200&h=630&fit=crop"), alt: article.cover.alt ?? "" };
  return pageMetadata(`/${article.slug}/`, article.title, article.description, article, image);
}

export default async function ArticlePage(props: Props) {
  const article = await find(props);
  const others = (await getPosts()).filter(({ slug }) => slug !== article.slug).slice(0, 5);
  const publisher = { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: `${site.url}/` };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@type": "Article", headline: article.title, description: article.description, datePublished: article.published, dateModified: article.modified, mainEntityOfPage: `${site.url}/${article.slug}/`, image: `${site.url}/opengraph-image.png`, author: publisher, publisher })} />
      <article className="wrap pb-20 pt-16 md:pb-28 md:pt-24">
        <Link href="/insights/" className="inline-block py-2 font-medium text-forest underline underline-offset-4">All insights</Link>
        <h1 className="headline mt-4 max-w-[20ch]">{article.title}</h1>
        <p className="mt-5"><ArticleDate date={article.published} /></p>
        <ArticleCover main post={article} className="mb-14 mt-10 h-64 md:h-[26rem]" />
        <div className="grid gap-16 lg:grid-cols-[1fr_20rem]">
          <ArticleBody body={article.body} />
          <aside aria-labelledby="more" className="border-t border-forest/20 pt-6 lg:sticky lg:top-28 lg:self-start">
            <h2 id="more" className="text-xl font-semibold">More insights</h2>
            <ul className="mt-4 space-y-4">
              {others.map((other) => <li key={other.slug}><Link href={`/${other.slug}/`} className="block py-1 text-forest underline underline-offset-4">{other.title}</Link></li>)}
            </ul>
          </aside>
        </div>
      </article>
      <DownloadSection />
    </>
  );
}
