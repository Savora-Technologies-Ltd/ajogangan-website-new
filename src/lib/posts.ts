import type { PortableTextBlock } from "@portabletext/react";
import { articles } from "@/content/articles";
import blog from "@/content/blog.json";

export type Photo = { url: string; width: number; height: number; alt?: string; crop?: Record<"top" | "bottom" | "left" | "right", number> | null; hotspot?: { x: number; y: number } | null };
export type Post = {
  slug: string;
  title: string;
  description: string;
  published: string;
  modified: string;
  /** Plain text from src/content, or rich text from Sanity. */
  body: string | PortableTextBlock[];
  cover?: Photo | null;
  /** Counted from the oldest post, so a post keeps its artwork when newer ones arrive. */
  number: number;
};

const photo = `alt, crop, hotspot, "url": asset->url, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height`;
const query = `*[_type == "post" && defined(slug.current)] | order(published desc, _createdAt desc) {
  "slug": slug.current, title, description, published, "modified": coalesce(updated, published),
  "cover": select(defined(cover.asset) => cover { ${photo} }),
  "body": body[] { ..., _type == "image" => { ${photo} } }
}`;

async function load(): Promise<Omit<Post, "number">[]> {
  if (!blog.projectId) return articles;
  // The public, read-only address: it returns published posts and never drafts, so no key is needed.
  const url = `https://${blog.projectId}.apicdn.sanity.io/v2025-02-19/data/query/${blog.dataset}?query=${encodeURIComponent(query)}`;
  const response = await fetch(url, { next: { revalidate: 60 } });
  // Throwing keeps the last good page online, instead of replacing it with an empty one.
  if (!response.ok) throw new Error(`Sanity answered ${response.status}`);
  return (await response.json()).result;
}

/** Newest first. Posts dated in the future stay hidden until that day (UTC). */
export async function getPosts(): Promise<Post[]> {
  const today = new Date().toISOString().slice(0, 10);
  const posts = (await load()).filter((post) => post.published <= today).sort((a, b) => b.published.localeCompare(a.published));
  return posts.map((post, i) => ({ ...post, number: posts.length - 1 - i }));
}

/** An address on Sanity's image service, cropped the way the editor asked. */
export function photoUrl({ url, width, height, crop }: Photo, options: string) {
  const rect = crop && [crop.left * width, crop.top * height, (1 - crop.left - crop.right) * width, (1 - crop.top - crop.bottom) * height].map(Math.round).join(",");
  return `${url}?${rect ? `rect=${rect}&` : ""}auto=format&${options}`;
}
