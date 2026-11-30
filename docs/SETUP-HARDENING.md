# Hardening (M6)

What runs on its own:
- **Every pull request** (`.github/workflows/ci.yml`) fails on type errors, Studio/site category drift, article output
  that doesn't match a tested transcript, broken internal links, any accessibility issue, SEO below 95 or performance
  below 80 (Lighthouse on mobile, 4 key pages). Reports are kept for 7 days under the run's **Artifacts**.
- **Every deploy** (`deploy.yml`) refuses to publish an export with broken internal links.
- Lighthouse runs on PRs only, not on every push, to save Actions minutes on the private repo.

Four things only you can do, about 20 minutes in total.

## 1. One address: www → fossnoobs.com
Cloudflare → **fossnoobs.com → Rules → Redirect Rules → Create rule → template "Redirect from WWW to root"**.
Check that it's a **301** and that **Preserve query string** is on, then deploy it.
Test: open `https://www.fossnoobs.com/blog`. It should end up at `https://fossnoobs.com/blog`.

## 2. Google Search Console
1. **search.google.com/search-console → Add property → Domain** → `fossnoobs.com`.
2. Google shows a TXT record. Add it in **Cloudflare → DNS → Records** (type TXT, name `@`), then click **Verify**.
   (Or let Search Console's "Cloudflare" button add it for you.)
3. **Sitemaps** → submit `https://fossnoobs.com/sitemap.xml`.
4. **URL inspection** → paste the homepage URL → **Request indexing**. Do the same for your best 2–3 how-tos.

## 3. Redirect old WordPress URLs (after 1–2 weeks)
Search Console → **Indexing → Pages → Not found (404)**. For every old URL that had real traffic, add a line to
`web/public/_redirects`:
```
/old-wordpress-slug/   /blog/new-slug   301
```
Paths without a matching new article go to the closest category (`/category/fix-it`) or `/blog`. Commit; the deploy
picks it up. Then click **Validate fix** in Search Console. Send me the 404 list if you'd rather I map them.

## 4. Uptime monitor (UptimeRobot, free)
1. Sign up at **uptimerobot.com**.
2. **New monitor → HTTP(s)**, URL `https://fossnoobs.com`, interval 5 minutes.
3. Alert contact: your email (add the mobile app if you want push alerts).
4. Optional: a second keyword monitor on `https://fossnoobs.com/blog` checking for the text `tested how-to`, which catches
   a deploy that publishes an empty site.

Cloudflare Pages rarely goes down; the monitor mostly catches DNS or domain mistakes (like the earlier 404).
