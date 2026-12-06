export type ChangeType = "launch" | "feature" | "design" | "content" | "fix" | "infra";

export type Change = { date: string; type: ChangeType; title: string; items: string[] };

/** Newest first. */
export const changelog: Change[] = [
  {
    date: "2026-12-06",
    type: "infra",
    title: "The blog moves to blog.stacknothing.com",
    items: [
      "Articles now live at blog.stacknothing.com/<article>, on their own fast host.",
      "Every stacknothing.com/blog link redirects permanently to the same page here.",
    ],
  },
  {
    date: "2026-12-02",
    type: "infra",
    title: "The blog moves to stacknothing.com/blog",
    items: [
      "Articles now live at stacknothing.com/blog/<article>, next to the rest of StackNothing.",
      "Every old blog.stacknothing.com link redirects permanently to its new address.",
    ],
  },
  {
    date: "2026-12-01",
    type: "launch",
    title: "blog.stacknothing.com goes live",
    items: [
      "Phase 02 of StackNothing: a blog for case studies, performance audits and caching deep-dives.",
      "Articles are written in MDX and live in the repo next to the code.",
      "Same brand as stacknothing.com: [ STACKNOTHING ] wordmark, Space Mono, blue, black and white.",
      "Dark and light themes, full-text search, RSS and per-article table of contents.",
    ],
  },
];
