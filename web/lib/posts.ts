import { site } from "./site";
import { versioned } from "./asset";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import GithubSlugger from "github-slugger";
import { cache } from "react";
import { categories, type CategoryKey } from "./site";

const POSTS_DIR = path.join(process.cwd(), "content/posts");

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  category: CategoryKey;
  categoryLabel: string;
  tags: string[];
  thumbnail: string | null;
  thumbnailAlt: string;
  readingMinutes: number;
  /** System the commands were run on, e.g. "Ubuntu 24.04.5 LTS". Shown as a badge; omit if not tested. */
  testedOn: string | null;
};

export type Heading = { id: string; text: string; depth: 2 | 3 };
export type Post = PostMeta & { body: string; headings: Heading[] };

export const tagSlug = (t: string) => new GithubSlugger().slug(t);

function extractHeadings(md: string): Heading[] {
  const slugger = new GithubSlugger();
  const out: Heading[] = [];
  let inFence = false;
  for (const line of md.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) continue;
    const m = /^(##|###)\s+(.+?)\s*#*$/.exec(line);
    if (m) {
      const text = m[2].replace(/`/g, "").replace(/\*\*/g, "");
      out.push({ id: slugger.slug(text), text, depth: m[1].length as 2 | 3 });
    }
  }
  return out;
}

function readPost(file: string): Post | null {
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { data, content } = matter(raw);
  if (data.draft && process.env.NODE_ENV === "production") return null;
  const slug = file.replace(/\.(mdx?|mdoc)$/, "");
  const category = (data.category in categories ? data.category : "command-line") as CategoryKey;
  return {
    slug,
    title: data.title,
    description: data.description ?? "",
    date: new Date(data.date).toISOString().slice(0, 10),
    author: !data.author || /^fossnoobs$/i.test(data.author) ? site.author : data.author,
    testedOn: data.testedOn ?? null,
    category,
    categoryLabel: categories[category].label,
    tags: Array.isArray(data.tags) ? data.tags : [],
    thumbnail: versioned(data.thumbnail ?? null),
    thumbnailAlt: data.thumbnailAlt ?? data.title,
    readingMinutes: Math.max(1, Math.round(readingTime(content).minutes)),
    body: content,
    headings: extractHeadings(content),
  };
}

export const getAllPosts = cache((): Post[] => {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => /\.(mdx?|mdoc)$/.test(f))
    .map(readPost)
    .filter((p): p is Post => p !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
});

export const getPost = (slug: string) => getAllPosts().find((p) => p.slug === slug) ?? null;

export const getAllTags = () => {
  const map = new Map<string, { name: string; count: number }>();
  for (const p of getAllPosts())
    for (const t of p.tags) {
      const s = tagSlug(t);
      map.set(s, { name: t, count: (map.get(s)?.count ?? 0) + 1 });
    }
  return [...map.entries()].map(([slug, v]) => ({ slug, ...v })).sort((a, b) => b.count - a.count);
};

export const getRelated = (post: Post, n = 3) =>
  getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({
      p,
      score: (p.category === post.category ? 2 : 0) + p.tags.filter((t) => post.tags.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score || (a.p.date < b.p.date ? 1 : -1))
    .slice(0, n)
    .map((x) => x.p);

export const toMeta = ({ body, headings, ...meta }: Post): PostMeta => meta;

export { formatDate } from "./format";
