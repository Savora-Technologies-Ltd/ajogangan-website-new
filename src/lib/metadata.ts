import type { Metadata } from "next";
import { site } from "@/content/site";

/** Title, description, canonical address and social card for one page. */
export function pageMetadata(path: string, title: string, description: string, article?: { published: string; modified: string }, image?: { url: string; alt: string } | null): Metadata {
  const images = [{ url: "/opengraph-image.png", alt: "AjoGangan: nine AI-generated portraits beside the words Our people. Our Ajo. Better Organised.", ...image, width: 1200, height: 630 }];
  const shared = { siteName: site.name, locale: "en_NG", title, description, url: path, images };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: article ? { ...shared, type: "article", publishedTime: article.published, modifiedTime: article.modified } : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const jsonLd = (data: object) => ({ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") });
