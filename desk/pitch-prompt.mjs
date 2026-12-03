// Builds .desk/prompt-pitch.md for one site.
// Usage: node desk/pitch-prompt.mjs <stacknothing|fossnoobs> [title to avoid]
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";

const [site, avoid = ""] = process.argv.slice(2);
const SITES = {
  stacknothing: {
    name: "stacknothing.com/blog (StackNothing)",
    subreddits: "r/javascript, r/typescript, r/reactjs, r/nextjs, r/node, r/webdev, r/css",
    brief: `The engineering blog of StackNothing, a frontend consultancy. Readers are working developers and tech leads.
Topics: JavaScript, TypeScript, React, Next.js, Node.js, CSS, web performance (Core Web Vitals, rendering, bundles, caching), accessibility and frontend tooling.
Not: WooCommerce, Drupal, WordPress, general career advice, AI hype.
Every article explains how something works underneath and shows correct, runnable code. Good examples: a new language or framework feature that shipped this month and what it replaces; a breaking change and how to migrate; a performance pitfall that is being discussed this week, with a measured fix.`,
  },
  fossnoobs: {
    name: "fossnoobs.com (FossNoobs)",
    subreddits: "r/linux, r/linux4noobs, r/Ubuntu, r/Fedora, r/archlinux, r/debian, r/selfhosted, r/opensource",
    brief: `FossNoobs: "Linux for everyone, from your first install to the kernel." Readers range from people switching from Windows or macOS to experienced Linux users; every post is marked Beginner, Intermediate or Advanced.
Sections: News (distro releases, kernel and desktop updates: what changed and whether to upgrade), Guides (how-tos, commands tested in clean Fedora, Ubuntu, Debian and Arch containers), Distros (reviews and comparisons), Apps (open-source apps and alternatives), Deep Dives (how Linux works).
Good examples: a distro or desktop release this week and which download or upgrade path is right for whom; a popular tool's new version and whether the usual setup still works; an open-source alternative that is trending.`,
  },
};
const s = SITES[site];
if (!s) throw new Error(`unknown site ${site}`);

async function existing() {
  if (site === "stacknothing") {
    return readdirSync("web/content/posts")
      .filter((f) => f.endsWith(".mdx"))
      .map((f) => (readFileSync(`web/content/posts/${f}`, "utf8").match(/^title:\s*["']?(.+?)["']?\s*$/m) || [])[1])
      .filter(Boolean);
  }
  const q = encodeURIComponent('*[_type == "post" && defined(slug.current)] | order(_createdAt desc)[0...80].title');
  const r = await fetch(`https://4ax1ewfz.apicdn.sanity.io/v2025-02-19/data/query/production?query=${q}`);
  if (!r.ok) throw new Error(`Sanity ${r.status}`);
  return (await r.json()).result || [];
}

const titles = await existing();
const inbox = existsSync(".desk/inbox.md") ? readFileSync(".desk/inbox.md", "utf8").trim() : "";
const p = readFileSync("desk/prompt-pitch.md", "utf8")
  .replaceAll("{{SITE}}", site)
  .replaceAll("{{SITE_NAME}}", s.name)
  .replaceAll("{{SITE_BRIEF}}", s.brief)
  .replaceAll("{{SUBREDDITS}}", s.subreddits)
  .replaceAll("{{TODAY}}", new Date().toISOString().slice(0, 10))
  .replaceAll("{{EXISTING}}", titles.length ? titles.map((t) => `  - ${t}`).join("\n") : "  (none yet)")
  .replaceAll("{{AVOID}}", avoid ? `The author just turned down this pitch, so pick a clearly different topic: "${avoid}"` : "Prefer the single most timely topic.")
  .replaceAll("{{INBOX}}", inbox || "(empty)");
writeFileSync(".desk/prompt-pitch.md", p);
console.log(`prompt ready: ${titles.length} existing titles, inbox ${inbox ? "has notes" : "empty"}`);
