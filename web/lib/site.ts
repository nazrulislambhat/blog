/**
 * blog.stacknothing.com: the StackNothing engineering blog.
 * Deep-dive case studies, frontend performance audits and caching mechanics for WordPress, WooCommerce,
 * Drupal and Next.js. Posts are MDX files in content/posts.
 */
export const site = {
  name: "StackNothing Blog",
  /** The brand inside a sentence. */
  nameInline: "StackNothing",
  wordmark: "[ STACKNOTHING ]",
  domain: "blog.stacknothing.com",
  url: "https://blog.stacknothing.com",
  tagline: "Engineering notes from StackNothing.",
  description:
    "Architecture case studies, frontend performance audits and caching deep dives for WordPress, WooCommerce, Drupal and Next.js, written at StackNothing.",
  author: "StackNothing",
  ogImage: "/og-default.png",
  themeColor: { light: "#FFFFFF", dark: "#0A0A0A" },
  social: {
    x: "https://x.com/stacknothing",
    linkedin: "https://www.linkedin.com/company/stacknothing",
    github: "https://github.com/stacknothing",
    instagram: "https://www.instagram.com/stacknothing/",
  } as Record<"x" | "linkedin" | "github" | "instagram", string>,
  /** The company behind the blog: links back to the main site. */
  company: { name: "StackNothing LLC", short: "StackNothing", url: "https://stacknothing.com" },
};

export const socialLinks = [
  { key: "x", label: "X", handle: "@stacknothing", url: site.social.x, what: "Short engineering notes and new posts." },
  { key: "linkedin", label: "LinkedIn", handle: "StackNothing", url: site.social.linkedin, what: "Case studies and company updates." },
  { key: "github", label: "GitHub", handle: "stacknothing", url: site.social.github, what: "Open code and the snippets from these posts." },
  { key: "instagram", label: "Instagram", handle: "@stacknothing", url: site.social.instagram, what: "Behind-the-build visuals." },
] as const;

type Category = {
  label: string;
  nav?: string;
  pillar: boolean;
  blurb: string;
  intro: string;
};

/**
 * Three pillars carry the blog (the "Phase 02 // Knowledge sharing" plan); topics group posts by platform.
 * A post has one category; use tags for everything else.
 */
export const categories = {
  // ---- pillars ----
  "case-studies": {
    label: "Case Studies",
    pillar: true,
    blurb: "Architecture deep dives from real builds: the problem, the decisions and the numbers.",
    intro: "How a project was actually built: constraints, the options considered, what we chose and why, and what the result measured.",
  },
  performance: {
    label: "Performance Audits",
    nav: "Performance",
    pillar: true,
    blurb: "Frontend performance audits: Core Web Vitals, what was slow, and the fixes that moved the numbers.",
    intro: "Each audit shows the starting measurements, how the bottlenecks were found, the fixes in order of impact, and the before-and-after numbers.",
  },
  caching: {
    label: "Caching Mechanics",
    nav: "Caching",
    pillar: true,
    blurb: "How caching really works in WordPress, WooCommerce, Drupal and Next.js, and how to diagnose it.",
    intro: "Page, object, edge and data caches: what each layer stores, why a page is or isn't cached, and how to prove it with headers and logs.",
  },
  // ---- topics ----
  nextjs: {
    label: "Next.js",
    pillar: false,
    blurb: "App Router architecture, rendering strategies, data caching and migrations to Next.js 16.",
    intro: "Rendering modes, the data cache, static export, and moving older stacks onto modern Next.js.",
  },
  wordpress: {
    label: "WordPress & WooCommerce",
    nav: "WordPress",
    pillar: false,
    blurb: "Headless and classic WordPress, WooCommerce checkout speed and cache diagnostics.",
    intro: "Object cache, page cache and CDN rules for WordPress and WooCommerce, including the cart and checkout pages that must never be cached.",
  },
  drupal: {
    label: "Drupal",
    pillar: false,
    blurb: "Drupal render cache, cache tags and contexts, BigPipe and headless Drupal.",
    intro: "Cache tags, contexts and max-age, Internal Page Cache versus Dynamic Page Cache, and front ends on decoupled Drupal.",
  },
  architecture: {
    label: "Frontend Architecture",
    nav: "Architecture",
    pillar: false,
    blurb: "Scalable frontend structure: design systems, component libraries, build tooling and monorepos.",
    intro: "How to structure a frontend so it stays fast and changeable as the team and the codebase grow.",
  },
  accessibility: {
    label: "Accessibility",
    pillar: false,
    blurb: "WCAG 2.2 AA in practice: audits, fixes and patterns that hold up in real products.",
    intro: "Practical accessibility: what audits find most often, how to fix it, and how to keep it fixed.",
  },
  tooling: {
    label: "Docs & Tooling",
    nav: "Tooling",
    pillar: false,
    blurb: "MDX documentation pipelines, CI quality gates and developer tooling.",
    intro: "The tooling behind shipping well: MDX docs, Lighthouse in CI, link checks and release automation.",
  },
} as const satisfies Record<string, Category>;

export const pillarKeys = Object.entries(categories).filter(([, c]) => c.pillar).map(([k]) => k) as CategoryKey[];
export const topicKeys = Object.entries(categories).filter(([, c]) => !c.pillar).map(([k]) => k) as CategoryKey[];
export const navLabel = (k: CategoryKey) => ("nav" in categories[k] ? (categories[k] as Category).nav! : categories[k].label);

export type CategoryKey = keyof typeof categories;

/** Turns a site-relative path into an absolute URL (for feeds, JSON-LD and social cards). */
export const absUrl = (u: string) => (/^https?:\/\//.test(u) ? u : `${site.url}${u}`);
