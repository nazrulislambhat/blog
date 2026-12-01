# stacknothing.com/blog

**Engineering notes from StackNothing.** Deep dives into JavaScript, TypeScript, React, Next.js, Node.js and modern CSS, plus case studies and performance write-ups.

Phase 02 of [StackNothing](https://stacknothing.com) // Knowledge sharing.

| Folder | What's in it |
| --- | --- |
| [`web/`](web/) | The site: Next.js 16 static export, React 19, Tailwind 4, MDX |
| [`web/content/posts/`](web/content/posts/) | Articles, one `.mdx` file each |
| [`docs/PLAN.md`](docs/PLAN.md) | What the blog covers and the first series |
| [`docs/SETUP-CLOUDFLARE.md`](docs/SETUP-CLOUDFLARE.md) | Hosting, custom domain and the fossnoobs.com redirect |

## Run it

```bash
cd web
npm install
npm run dev      # http://localhost:3000
```

## Write an article

Create `web/content/posts/<slug>.mdx`:

```mdx
---
title: "What actually happens when a React component re-renders"
description: "One or two sentences for search results and cards."
date: 2026-12-15
category: deep-dives       # deep-dives | case-studies | performance | javascript | typescript | react | nextjs | nodejs | css | architecture | accessibility | tooling
tags: [react, rendering]
testedOn: "React 19.3 · Chrome 131"   # optional: where the numbers were measured
thumbnail: /images/posts/<slug>.png              # optional, 1200×630
draft: true                                      # optional: hidden in production builds
---

Body in Markdown, plus these components:

<Callout tone="note|warning|result" title="...">...</Callout>
<Metrics><Metric label="LCP" before="4.1 s" after="1.9 s" note="Lab, Moto G4, 4G" /></Metrics>
<Figure src="/images/posts/x.png" alt="..." caption="..." />
```

Push to `main` and GitHub Actions builds and deploys to Cloudflare Pages.

## Checks

`npx tsc --noEmit`, `npm run build`, `node scripts/check-links.mjs`, and Lighthouse CI on pull requests (accessibility 100, SEO ≥ 95, performance ≥ 80).
