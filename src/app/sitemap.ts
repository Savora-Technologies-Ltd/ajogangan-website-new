import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/about/", "/insights/", "/contact-us/", "/privacy-policy/", "/terms-conditions/"];
  return [
    ...pages.map((path) => ({ url: `${site.url}${path}` })),
    ...articles.map((article) => ({ url: `${site.url}/${article.slug}/`, lastModified: article.modified })),
  ];
}
