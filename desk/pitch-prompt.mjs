// Builds .desk/prompt-pitch.md for one site.
// Usage: node desk/pitch-prompt.mjs <stacknothing|fossnoobs> [rejected subjects]
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { desk } from "./lib.mjs";

const [site, rejected = ""] = process.argv.slice(2);
const SITES = {
  stacknothing: {
    name: "stacknothing.com/blog (StackNothing)",
    sources: "MDN, web.dev, official framework blogs and release notes, Can I use, GitHub trending, Hacker News, Reddit (r/webdev, r/javascript, r/reactjs, r/nextjs, r/node, r/css, r/typescript), dev.to",
    brief: `The engineering blog of StackNothing, a frontend consultancy. Readers are working web developers, from juniors to tech leads, who build sites and apps with JavaScript, TypeScript, React, Next.js, Node.js and CSS.
Areas: JavaScript, TypeScript, React, Next.js, Node.js, CSS, web performance (Core Web Vitals, images, fonts, bundles), accessibility, browser features, developer tooling.
Not: WooCommerce, Drupal, WordPress, career advice, AI hype.`,
    good: [
      "- CSS anchor positioning works in every browser now: replace your tooltip library",
      "- You probably don't need useEffect for that: 5 cases and what to use instead",
      "- Node.js can run TypeScript files directly now: what works and what doesn't",
      "- Why your LCP is slow: the 4 causes we find most often, and the fixes",
      "- structuredClone, Object.groupBy and Array.at: built-ins that replace lodash",
    ],
    bad: [
      "- Next.js 16.5 route.go: how Go Route Handlers run and when they beat route.ts",
      "- Node.js 26.14 adds fs.mkstemp: safe temporary files without the race",
      "- Node.js November security release: which HTTP/2 and TLS code patterns need patching",
    ],
  },
  fossnoobs: {
    name: "fossnoobs.com (FossNoobs)",
    sources: "official distro and project announcements, 9to5Linux, OMG! Ubuntu, Phoronix, It's FOSS, LWN, GitHub trending, Reddit (r/linux, r/linux4noobs, r/Ubuntu, r/Fedora, r/archlinux, r/selfhosted, r/opensource)",
    brief: `FossNoobs: "Linux for everyone, from your first install to the kernel." Readers range from people switching from Windows or macOS to experienced Linux users; every post is marked Beginner, Intermediate or Advanced.
Sections: News (distro releases, kernel and desktop updates: what changed and whether to upgrade), Guides (how-tos with commands tested on Fedora, Ubuntu, Debian and Arch), Distros (reviews and comparisons), Apps (open-source apps and alternatives), Deep Dives (how Linux works).`,
    good: [
      "- Ubuntu 26.04 is out: should you upgrade, and how to do it safely",
      "- 5 open-source apps that replace paid Windows tools",
      "- Your first week on Linux: the 10 commands you will actually use",
      "- Flatpak, Snap or the package manager: which to use for what",
      "- GNOME 50 is here: the changes you will notice on day one",
    ],
    bad: [
      "- Linux 6.19 merges a new scheduler extension for sched_ext BPF programs",
      "- Mesa 26.1.3 fixes a shader cache regression on RDNA2",
    ],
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
// Everything pitched for this site in the last three weeks, from the desk.
const offered = await desk(`/api/offered/${site}`).catch(() => []);
const inbox = existsSync(".desk/inbox.md") ? readFileSync(".desk/inbox.md", "utf8").trim() : "";
const list = (xs, empty) => (xs.length ? xs.map((t) => `  - ${t}`).join("\n") : `  ${empty}`);
const p = readFileSync("desk/prompt-pitch.md", "utf8")
  .replaceAll("{{SITE}}", site)
  .replaceAll("{{SITE_NAME}}", s.name)
  .replaceAll("{{SITE_BRIEF}}", s.brief)
  .replaceAll("{{SOURCES}}", s.sources)
  .replaceAll("{{GOOD_HEADLINES}}", s.good.join("\n"))
  .replaceAll("{{BAD_HEADLINES}}", s.bad.join("\n"))
  .replaceAll("{{TODAY}}", new Date().toISOString().slice(0, 10))
  .replaceAll("{{EXISTING}}", list(titles, "(none yet)"))
  .replaceAll("{{OFFERED}}", list(offered.map((o) => `${o.title} (${o.area || "?"})`), "(nothing yet)"))
  .replaceAll("{{REJECTED}}", rejected
    ? `The author turned down pitches about these areas today, so stay away from them entirely and go wide: ${rejected}`
    : "Spread the three across the site's areas.")
  .replaceAll("{{INBOX}}", inbox || "(empty)");
writeFileSync(".desk/prompt-pitch.md", p);
console.log(`prompt ready: ${titles.length} published, ${offered.length} offered recently, rejected areas: ${rejected || "none"}`);
