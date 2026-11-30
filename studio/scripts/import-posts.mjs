// One-time (re-runnable) import of web/content/posts/*.mdx into Sanity.
// Uploads each thumbnail as an image asset. Documents get the id `post-<slug>`, so running it again updates
// instead of duplicating. Usage: SANITY_STUDIO_PROJECT_ID=... SANITY_WRITE_TOKEN=... npm run import-posts
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { createClient } from "@sanity/client";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const postsDir = path.join(root, "web/content/posts");
const { SANITY_STUDIO_PROJECT_ID: projectId, SANITY_STUDIO_DATASET: dataset = "production", SANITY_WRITE_TOKEN: token } = process.env;
if (!projectId || !token) {
  console.error("Set SANITY_STUDIO_PROJECT_ID and SANITY_WRITE_TOKEN (see .env.example).");
  process.exit(1);
}
const client = createClient({ projectId, dataset, token, apiVersion: "2025-01-01", useCdn: false });
const dry = process.argv.includes("--dry-run");

for (const file of fs.readdirSync(postsDir).filter((f) => f.endsWith(".mdx"))) {
  const slug = file.replace(/\.mdx$/, "");
  const { data, content } = matter(fs.readFileSync(path.join(postsDir, file), "utf8"));
  if (data.source === "sanity") continue; // written by the sync script: already in Sanity
  const doc = {
    _id: `post-${slug}`,
    _type: "post",
    title: data.title,
    slug: { _type: "slug", current: slug },
    description: data.description,
    category: data.category,
    body: content.trim() + "\n",
    testedOn: data.testedOn || undefined,
    date: String(data.date instanceof Date ? data.date.toISOString().slice(0, 10) : data.date),
    author: data.author || "fossnoobs",
    tags: data.tags || [],
  };
  if (data.thumbnail && !dry) {
    const img = path.join(root, "web/public", data.thumbnail);
    const asset = await client.assets.upload("image", fs.createReadStream(img), { filename: path.basename(img) });
    doc.thumbnail = { _type: "image", asset: { _type: "reference", _ref: asset._id }, alt: data.thumbnailAlt || data.title };
  }
  if (dry) console.log("would import", doc._id, doc.title);
  else {
    await client.createOrReplace(doc);
    console.log("imported", doc._id);
  }
}
