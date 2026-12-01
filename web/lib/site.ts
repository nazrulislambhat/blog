/**
 * stacknothing.com/blog: the StackNothing engineering blog.
 * Deep dives into languages and frameworks (JavaScript, TypeScript, React, Next.js, Node.js, CSS),
 * case studies and performance audits. Posts are MDX files in content/posts.
 */
export const site = {
  name: "StackNothing Blog",
  /** The brand inside a sentence. */
  nameInline: "StackNothing",
  wordmark: "[ STACKNOTHING ]",
  domain: "stacknothing.com/blog",
  url: "https://stacknothing.com/blog",
  tagline: "Engineering notes from StackNothing.",
  description:
    "Deep dives into JavaScript, TypeScript, React, Next.js and the rest of the modern frontend stack: how things work, case studies and performance audits, written at StackNothing.",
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
 * Three pillars carry the blog (the "Phase 02 // Knowledge sharing" plan); topics group posts by language or framework.
 * A post has one category; use tags for everything else.
 */
export const categories = {
  // ---- pillars ----
  "deep-dives": {
    label: "Deep Dives",
    pillar: true,
    blurb: "How languages and frameworks really work: the runtime, the compiler and the rendering model underneath.",
    intro: "One feature or mechanism per article, taken apart until it makes sense: what it does, how it's implemented, and where it bites in production code.",
  },
  "case-studies": {
    label: "Case Studies",
    pillar: true,
    blurb: "Architecture write-ups from client builds: the problem, the decisions and the numbers.",
    intro: "How a project was actually built: constraints, the options considered, what we chose and why, and what the result measured.",
  },
  performance: {
    label: "Performance",
    pillar: true,
    blurb: "Core Web Vitals, rendering, bundles and caching: what was slow, why, and the fix that moved the numbers.",
    intro: "Each article shows the starting measurements, how the bottleneck was found, the fix, and the before-and-after numbers.",
  },
  // ---- languages & frameworks ----
  javascript: {
    label: "JavaScript",
    pillar: false,
    blurb: "The language and the runtime: event loop, modules, closures, async and new ECMAScript features.",
    intro: "Core JavaScript explained properly, from the event loop to the latest ECMAScript proposals that actually shipped.",
  },
  typescript: {
    label: "TypeScript",
    pillar: false,
    blurb: "Type system patterns, generics, inference and keeping large codebases type-safe.",
    intro: "Practical TypeScript: the type-level tricks worth knowing, the ones to avoid, and config that scales.",
  },
  react: {
    label: "React",
    pillar: false,
    blurb: "Rendering, hooks, Server Components, Suspense and state: how React works under the hood.",
    intro: "React from the inside: reconciliation, hooks, Server Components and the patterns that keep components fast.",
  },
  nextjs: {
    label: "Next.js",
    pillar: false,
    blurb: "App Router architecture, rendering strategies, the data cache and migrations to Next.js 16.",
    intro: "Rendering modes, caching, static export, and moving older apps onto modern Next.js.",
  },
  nodejs: {
    label: "Node.js",
    nav: "Node.js",
    pillar: false,
    blurb: "Node.js and server-side JavaScript: streams, workers, APIs and tooling.",
    intro: "Server-side JavaScript: the Node.js runtime, APIs and the tooling the frontend depends on.",
  },
  css: {
    label: "CSS & Tailwind",
    nav: "CSS",
    pillar: false,
    blurb: "Modern CSS, layout, container queries, cascade layers and Tailwind at scale.",
    intro: "Modern CSS features and how to use Tailwind in large projects without losing control of the cascade.",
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
    blurb: "WCAG 2.2 AA in practice: audits, fixes and patterns that hold up in shipped products.",
    intro: "Practical accessibility: what audits find most often, how to fix it, and how to keep it fixed.",
  },
  tooling: {
    label: "Docs & Tooling",
    nav: "Tooling",
    pillar: false,
    blurb: "MDX documentation pipelines, build tools, CI quality gates and developer tooling.",
    intro: "The tooling behind shipping well: MDX docs, bundlers, Lighthouse in CI, link checks and release automation.",
  },
} as const satisfies Record<string, Category>;

export const pillarKeys = Object.entries(categories).filter(([, c]) => c.pillar).map(([k]) => k) as CategoryKey[];
export const topicKeys = Object.entries(categories).filter(([, c]) => !c.pillar).map(([k]) => k) as CategoryKey[];
export const navLabel = (k: CategoryKey) => ("nav" in categories[k] ? (categories[k] as Category).nav! : categories[k].label);

export type CategoryKey = keyof typeof categories;

/** Turns a site-relative path into an absolute URL (for feeds, JSON-LD and social cards). */
export const absUrl = (u: string) => (/^https?:\/\//.test(u) ? u : `${site.url}${u}`);
