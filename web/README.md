# fossnoobs.com

The blog frontend: Next.js 16 (React 19) with Tailwind CSS 4. Posts are Markdown files in this repo, and Keystatic provides a free admin panel at `/keystatic` in local dev.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
                     # CMS: http://localhost:3000/keystatic
```

In local mode, Keystatic writes straight to `content/posts/*.mdx` and `public/images/posts/`.

## How content works

- One post is one file: `content/posts/<slug>.mdx` (frontmatter + Markdown).
- Images go in `public/images/posts/<slug>/`.
- Frontmatter fields: `title`, `description`, `date`, `author`, `category`, `tags`, `thumbnail`, `thumbnailAlt`, `draft`.
- Categories are defined in `lib/site.ts`: `command-line`, `distros`, `apps`, `guides`, `news`.
- Posts with `draft: true` are hidden in production builds.

Automated drafts arrive the same way: as a pull request that adds one `.mdx` file and its images. Review the PR and merge it to publish.

## Build and deploy

`npm run build` makes a static site in `out/`. GitHub Actions (`.github/workflows/deploy.yml`) builds it and uploads it to Cloudflare Pages on every push to `main`. First-time setup is in [`docs/SETUP-CLOUDFLARE.md`](../docs/SETUP-CLOUDFLARE.md).

- Keystatic only runs in `npm run dev`. Its files are named `*.cms.tsx` / `*.cms.ts`, which `next.config.ts` leaves out of production builds, because a static site can't serve its API. Edit posts locally, commit, push. Sanity replaces it in M3.
- `public/_headers` sets security and cache headers. `public/_redirects` maps old WordPress URLs.
- Post images are WebP files made by `brand/tools/post_assets.py` from `content/posts/<slug>.images.json`; there is no image server, so `next/image` runs unoptimised.

## Before applying for AdSense

- [ ] Set up email for `hello@` and `partners@fossnoobs.com` (Cloudflare Email Routing is free), or change the addresses in `lib/site.ts`.
- [ ] Create the X and Instagram handles, or update `site.social`.
- [ ] Publish a solid base of original, useful posts.
- [ ] Verify the site in Google Search Console and submit `/sitemap.xml`.
- [ ] After approval, add `public/ads.txt` with your publisher ID, plus a consent banner (Google's certified CMP) for EEA/UK visitors.

## What's included

- Pages: Home, All articles, Post, Category, Tag, Search, About, Editorial policy, Advertise (brand deals), Contact, Privacy policy, Terms, Disclaimer, 404.
- SEO: per-page metadata, canonical URLs, Open Graph/Twitter cards, `BlogPosting` and `BreadcrumbList` JSON-LD, `sitemap.xml`, `robots.txt`, `rss.xml`, and `noindex` on thin tag pages and search.
- Performance: pages are statically generated, fonts are self-hosted, images go through `next/image` (AVIF/WebP), and the only client JavaScript is the header, table of contents, copy buttons and search.
- Accessibility: skip link, landmarks, visible focus styles, `aria-current` in navigation and the table of contents, reduced-motion support, and colour contrast tuned for both themes.
