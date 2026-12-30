import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getPosts } from "@/lib/posts";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["/", "/about/", "/insights/", "/contact-us/", "/privacy-policy/", "/terms-conditions/"];
  return [
    ...pages.map((path) => ({ url: `${site.url}${path}` })),
    ...(await getPosts()).map((article) => ({ url: `${site.url}/${article.slug}/`, lastModified: article.modified })),
  ];
}
