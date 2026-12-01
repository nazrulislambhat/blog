export type ChangeType = "launch" | "feature" | "design" | "content" | "fix" | "infra";

export type Change = { date: string; type: ChangeType; title: string; items: string[] };

/** Newest first. */
export const changelog: Change[] = [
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
