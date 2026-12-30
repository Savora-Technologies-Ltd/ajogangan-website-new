import { defineArrayMember, defineField, defineType } from "sanity";

/** Addresses the website already uses for something else. */
const taken = ["about", "insights", "contact-us", "privacy-policy", "terms-conditions", "download", "api", "gone", "feed", "category", "tag", "author", "product", "portfolio", "service", "career", "pxl-template", "shop", "cart", "checkout", "my-account"];

const alt = defineField({
  name: "alt",
  title: "Describe the photo",
  type: "string",
  description: "One short sentence, read aloud to people who cannot see it.",
  validation: (rule) => rule.custom((value, context) => ((context.parent as { asset?: unknown } | undefined)?.asset && !value ? "Describe the photo" : true)),
});

export const post = defineType({
  name: "post",
  title: "Blog post",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => [rule.required(), rule.max(90).warning("Long titles get cut off in Google.")] }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      description: "Press Generate. Do not change it after publishing, or links to the post will break.",
      options: { source: "title", maxLength: 90 },
      validation: (rule) =>
        rule.required().custom((slug) => {
          if (!slug?.current) return true;
          if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug.current)) return "Use only small letters, numbers and single hyphens";
          return taken.includes(slug.current) ? "The website already uses this address for another page" : true;
        }),
    }),
    defineField({ name: "description", title: "Summary", type: "text", rows: 3, description: "One or two sentences. Shown on the Insights page and in Google.", validation: (rule) => [rule.required(), rule.max(160).warning("Google usually shows about 160 characters.")] }),
    defineField({ name: "published", title: "Date", type: "date", description: "Pick a future date to schedule the post, then press Publish.", initialValue: () => new Date().toISOString().slice(0, 10), validation: (rule) => rule.required() }),
    defineField({ name: "updated", title: "Last updated", type: "date", description: "Only if you make a real change to an old post." , validation: (rule) => rule.min(rule.valueOfField("published")) }),
    defineField({ name: "cover", title: "Cover photo", type: "image", description: "Landscape, at least 1600 pixels wide. Leave empty to use the website's own artwork.", options: { hotspot: true, accept: "image/jpeg,image/png,image/webp" }, fields: [alt] }),
    defineField({
      name: "body",
      title: "Article",
      type: "array",
      validation: (rule) => rule.required(),
      of: [
        defineArrayMember({
          type: "block",
          styles: [{ title: "Text", value: "normal" }, { title: "Heading", value: "h2" }, { title: "Small heading", value: "h3" }],
          lists: [{ title: "Bullets", value: "bullet" }, { title: "Numbers", value: "number" }],
          marks: {
            decorators: [{ title: "Bold", value: "strong" }, { title: "Italic", value: "em" }],
            annotations: [{ name: "link", title: "Link", type: "object", fields: [{ name: "href", title: "Address", type: "url", validation: (rule) => rule.required().uri({ allowRelative: true, scheme: ["https", "http", "mailto", "tel"] }) }] }],
          },
        }),
        defineArrayMember({ type: "image", title: "Photo", options: { hotspot: true, accept: "image/jpeg,image/png,image/webp" }, fields: [alt] }),
      ],
    }),
  ],
  orderings: [{ title: "Newest first", name: "newest", by: [{ field: "published", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "published", media: "cover" } },
});
