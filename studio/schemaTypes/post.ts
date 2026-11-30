import { defineField, defineType } from "sanity";
import { categories } from "./categories";

const BANNED = /\b(simply|just|obviously|ultimate|game.?changer)\b/i;

export const post = defineType({
  name: "post",
  title: "How-to",
  type: "document",
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "meta", title: "Details" },
  ],
  fields: [
    defineField({
      name: "title",
      type: "string",
      group: "content",
      validation: (r) => [
        r.required().max(90),
        r.custom((v) => (v && BANNED.test(v) ? "Brand voice: avoid simply / just / obviously / ultimate" : true)).warning(),
      ],
    }),
    defineField({
      name: "slug",
      type: "slug",
      group: "content",
      options: { source: "title", maxLength: 80 },
      description: "The URL: fossnoobs.com/blog/<slug>. Don't change it after publishing.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "description",
      type: "text",
      rows: 3,
      group: "content",
      description: "Shown in Google results and link previews. 120-160 characters.",
      validation: (r) => r.required().min(70).max(200),
    }),
    defineField({
      name: "category",
      type: "string",
      group: "content",
      options: { list: categories, layout: "dropdown" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "thumbnail",
      type: "image",
      group: "content",
      description: "1200×630. Make it with brand/tools/post_assets.py (the og spec) so it matches the brand.",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt text", type: "string", validation: (r) => r.required() })],
    }),
    defineField({
      name: "body",
      title: "Article",
      type: "markdown",
      group: "content",
      description: "Markdown. Paste command output exactly as the terminal printed it, in ```text blocks.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "testedOn",
      title: "Tested on",
      type: "string",
      group: "meta",
      description: 'The system every command was run on, e.g. "Ubuntu 24.04.5 LTS". Leave empty if not tested; no badge is shown.',
    }),
    defineField({ name: "date", type: "date", group: "meta", initialValue: () => new Date().toISOString().slice(0, 10), validation: (r) => r.required() }),
    defineField({ name: "author", type: "string", group: "meta", initialValue: "fossnoobs", validation: (r) => r.required() }),
    defineField({ name: "tags", type: "array", group: "meta", of: [{ type: "string" }], options: { layout: "tags" } }),
  ],
  orderings: [{ title: "Newest", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
  preview: {
    select: { title: "title", category: "category", date: "date", media: "thumbnail" },
    prepare: ({ title, category, date, media }) => ({ title, subtitle: `${category ?? "no category"} · ${date ?? ""}`, media }),
  },
});
