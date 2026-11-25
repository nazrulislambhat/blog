# fossnoobs.com

The blog frontend: Next.js 16 (React 19) with Tailwind CSS 4. Posts are Markdown files in this repo, and Keystatic provides a free admin panel at `/keystatic`.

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

## Deploy (free)

1. Push this folder to a GitHub repo (for example `nazrulislambhat/fossnoobs`).
2. Import the repo on Vercel or Cloudflare Pages. No config is needed for Vercel.
3. Point `fossnoobs.com` at it in your DNS.

### Use the CMS on the live site (Keystatic GitHub mode)

1. Set `NEXT_PUBLIC_KEYSTATIC_STORAGE=github` and `NEXT_PUBLIC_KEYSTATIC_REPO=<owner>/<repo>`.
2. Run `npm run dev` once with those values, open `/keystatic`, and follow the prompt to create the GitHub App. It writes the `KEYSTATIC_*` secrets into `.env`.
3. Copy those secrets to your host's environment variables.

From then on, saving in `/keystatic` on fossnoobs.com commits to GitHub, and your host redeploys automatically.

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
