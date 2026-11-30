# Hardening (M6)

What runs on its own:
- **Every pull request** (`.github/workflows/ci.yml`) fails on type errors, Studio/site category drift, article output
  that doesn't match a tested transcript, broken internal links, any accessibility issue, SEO below 95 or performance
  below 80 (Lighthouse on mobile, 4 key pages). Reports are kept for 7 days under the run's **Artifacts**.
- **Every build** (on Vercel too) fails if an internal link is broken (`postbuild` → `scripts/check-links.mjs`), so it
  never goes live.
- Lighthouse runs on PRs only, not on every push, to save Actions minutes on the private repo.

Four things only you can do, about 20 minutes in total.

## 1. One address: www → fossnoobs.com
Vercel → fossnoobs → **Settings → Domains** → add `www.fossnoobs.com` → **Redirect to fossnoobs.com** (308).
Test: open `https://www.fossnoobs.com/blog`. It should end up at `https://fossnoobs.com/blog`.

## 2. Google Search Console
1. **search.google.com/search-console → Add property → Domain** → `fossnoobs.com`.
2. Google shows a TXT record. Add it where your DNS is managed (type TXT, name `@`), then click **Verify**.
3. **Sitemaps** → submit `https://fossnoobs.com/sitemap.xml`.
4. **URL inspection** → paste the homepage URL → **Request indexing**. Do the same for your best 2–3 how-tos.

## 3. Redirect old WordPress URLs (after 1–2 weeks)
Search Console → **Indexing → Pages → Not found (404)**. For every old URL that had real traffic, add an entry to
`redirects` in `web/vercel.json`:
```json
{ "source": "/old-wordpress-slug", "destination": "/blog/new-slug", "permanent": true }
```
Paths without a matching new article go to the closest category (`/category/fix-it`) or `/blog`. Commit; the deploy
picks it up. Then click **Validate fix** in Search Console. Send me the 404 list if you'd rather I map them.

## 4. Uptime monitor (UptimeRobot, free)
1. Sign up at **uptimerobot.com**.
2. **New monitor → HTTP(s)**, URL `https://fossnoobs.com`, interval 5 minutes.
3. Alert contact: your email (add the mobile app if you want push alerts).
4. Optional: a second keyword monitor on `https://fossnoobs.com/blog` checking for the text `tested how-to`, which catches
   a deploy that publishes an empty site.

Vercel rarely goes down; the monitor mostly catches DNS or domain mistakes and failed deploys.
