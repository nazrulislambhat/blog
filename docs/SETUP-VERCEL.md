# Hosting on Vercel

fossnoobs.com is a static Next.js export served by Vercel. Vercel builds and deploys every push to `main` on its own
(Git integration); pull requests get preview URLs. There is no deploy workflow in GitHub Actions any more.

- `web/vercel.json`: security headers, cache headers, clean URLs (`/blog/slug`, no `.html`, no trailing slash) and
  redirects for old WordPress URLs.
- `npm run build` runs `sync-sanity.mjs` first (pulls published posts) and `check-links.mjs` after, so a build with a
  broken internal link fails and never goes live.

## Project settings (Vercel → fossnoobs → Settings)
| Setting | Value |
| --- | --- |
| General → Root Directory | `web` |
| General → Framework Preset | Next.js |
| General → Node.js Version | 22.x |
| Build & Deployment → Build Command / Output | leave the defaults |

## Environment variables (Settings → Environment Variables, Production + Preview)
| Name | Value | When |
| --- | --- | --- |
| `SANITY_PROJECT_ID` | Sanity project ID | after `SETUP-SANITY.md` step 1 |
| `SANITY_DATASET` | `production` | optional |
| `NEXT_PUBLIC_KIT_FORM_ID` | Kit form number | after `SETUP-NEWSLETTER.md` step 3 |
| `NEXT_PUBLIC_ADSENSE_SLOT_RAIL` / `_END` / `_LISTING` | AdSense ad-unit slot numbers | when you create ad units |

Empty or missing = that feature stays hidden. After changing a variable, redeploy (Deployments → latest → Redeploy).

## Domains (Settings → Domains)
- `fossnoobs.com` is the primary domain.
- Add `www.fossnoobs.com` and set it to **redirect to fossnoobs.com (308)**. One canonical address.
- DNS records are whatever Vercel shows there. If DNS stays on Cloudflare, set those records to **DNS only (grey
  cloud)**; proxying Vercel through Cloudflare breaks its SSL and caching.

## Clean up Cloudflare Pages
The old Pages project still serves a copy of the site at fossnoobs.pages.dev, which Google can index as duplicate
content.
1. Cloudflare → **Workers & Pages → fossnoobs → Settings → Delete project**.
2. Cloudflare → **My Profile → API Tokens**: delete the Pages deploy token.
3. GitHub → **Settings → Secrets and variables → Actions**: delete `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
