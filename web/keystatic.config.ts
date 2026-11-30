import { config, collection, fields } from "@keystatic/core";
import { categories } from "./lib/site";

const repo = (process.env.NEXT_PUBLIC_KEYSTATIC_REPO ?? "nazrulislambhat/fossnoobs") as `${string}/${string}`;

export default config({
  storage:
    process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === "github"
      ? { kind: "github", repo }
      : { kind: "local" },
  ui: { brand: { name: "fossnoobs" } },
  collections: {
    posts: collection({
      label: "Posts",
      slugField: "title",
      path: "content/posts/*",
      format: { contentField: "content" },
      entryLayout: "content",
      columns: ["title", "date"],
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        description: fields.text({
          label: "Meta description",
          description: "Shown in Google and social previews. Aim for 140–160 characters.",
          multiline: true,
          validation: { length: { min: 50, max: 170 } },
        }),
        date: fields.date({ label: "Publish date", validation: { isRequired: true } }),
        author: fields.text({ label: "Author", defaultValue: "fossnoobs" }),
        testedOn: fields.text({ label: "Tested on", description: "e.g. Ubuntu 24.04.5 LTS. Leave empty if the commands weren't run." }),
        category: fields.select({
          label: "Category",
          options: Object.entries(categories).map(([value, c]) => ({ label: c.label, value })),
          defaultValue: "command-line",
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          itemLabel: (p) => p.value,
        }),
        thumbnail: fields.image({
          label: "Thumbnail (1200×630)",
          directory: "public/images/posts",
          publicPath: "/images/posts/",
        }),
        thumbnailAlt: fields.text({ label: "Thumbnail alt text" }),
        draft: fields.checkbox({ label: "Draft (hide from site)", defaultValue: false }),
        content: fields.mdx({
          label: "Content",
          options: {
            image: { directory: "public/images/posts", publicPath: "/images/posts/" },
          },
        }),
      },
    }),
  },
});
