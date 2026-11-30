// Runs before every build (npm "prebuild"). When SANITY_PROJECT_ID is set, pulls every *published* how-to from
// Sanity and writes it to content/posts/<slug>.mdx, so the site keeps reading plain Markdown files and nothing
// else changes. Posts that only exist in the repo are left alone. Without SANITY_PROJECT_ID this does nothing.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { createClient } from "@sanity/client";

const { SANITY_PROJECT_ID: projectId, SANITY_DATASET: dataset = "production", SANITY_READ_TOKEN: token } = process.env;
if (!projectId) {
  console.log("sync-sanity: SANITY_PROJECT_ID not set, using the posts in the repo.");
  process.exit(0);
}

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "../content/posts");
const client = createClient({ projectId, dataset, token, apiVersion: "2025-01-01", useCdn: false, perspective: "published" });

const posts = await client.fetch(`*[_type == "post" && defined(slug.current)] | order(date desc) {
  title, "slug": slug.current, description, date, author, testedOn, category, tags,
  "thumbnail": thumbnail.asset->url, "thumbnailAlt": thumbnail.alt, body
}`);

const written = new Set();
for (const p of posts) {
  if (!/^[a-z0-9-]+$/.test(p.slug)) {
    console.warn(`sync-sanity: skipping "${p.title}": slug "${p.slug}" must be lowercase letters, numbers and hyphens`);
    continue;
  }
  const fm = {
    title: p.title,
    description: p.description,
    date: p.date,
    author: p.author || "fossnoobs",
    ...(p.testedOn ? { testedOn: p.testedOn } : {}),
    category: p.category,
    tags: p.tags || [],
    // Sanity's image CDN crops to the OG size and serves WebP
    ...(p.thumbnail ? { thumbnail: `${p.thumbnail}?w=1200&h=630&fit=crop&auto=format`, thumbnailAlt: p.thumbnailAlt || p.title } : {}),
    draft: false,
    source: "sanity",
  };
  fs.writeFileSync(path.join(dir, `${p.slug}.mdx`), matter.stringify("\n" + (p.body || "").trim() + "\n", fm));
  written.add(`${p.slug}.mdx`);
}

// Remove files that came from Sanity but were unpublished or deleted there
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".mdx") && !written.has(f))) {
  const { data } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
  if (data.source === "sanity") {
    fs.unlinkSync(path.join(dir, f));
    console.log(`sync-sanity: removed ${f} (no longer published in Sanity)`);
  }
}
console.log(`sync-sanity: ${written.size} post(s) from Sanity (${projectId}/${dataset}).`);
