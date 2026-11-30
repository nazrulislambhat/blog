export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { categories, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latest = posts[0]?.date ?? new Date().toISOString().slice(0, 10);
  const pages = ["", "/blog", "/topics", "/newsletter", "/about", "/advertise", "/contact", "/stack", "/changelog", "/editorial-policy", "/privacy-policy", "/terms", "/disclaimer"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: latest, priority: p === "" ? 1 : 0.5 })),
    ...Object.keys(categories)
      .filter((c) => posts.filter((p) => p.category === c).length >= 3) // matches the noindex rule on category pages
      .map((c) => ({ url: `${site.url}/category/${c}`, lastModified: latest, priority: 0.6 })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date, priority: 0.8 })),
  ];
}
