# fossnoobs build milestones

Each milestone ends with something live you can check. Build them in order: M2 starts the 30-day social test, and M7 onwards waits for the day-30 gate.

Legend: **Build** = what gets made · **How** = the technical steps · **Done when** = the check · **You** = what only you can do.

---

## M0: Accounts and secrets (day 1, about 1 hour of your time)

**Build:** every account the system needs, all on free plans.

**You:**
1. Create accounts or handles: Cloudflare, Sanity, Buffer (connect X, Instagram Professional and YouTube), Kit, and a Telegram bot via @BotFather.
2. Reserve @fossnoobs on X, Instagram and YouTube, and upload the avatar and headers from `brand/assets/`.
3. Point fossnoobs.com's nameservers to Cloudflare. Turn on Email Routing for hello@ and partners@.
4. Run `claude setup-token` on your machine.
5. Add these repo secrets in GitHub › Settings › Secrets › Actions:

| Secret | From |
| --- | --- |
| `CLAUDE_CODE_OAUTH_TOKEN` | `claude setup-token` |
| `BUFFER_API_KEY` | Buffer › Settings › API |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | @BotFather, then message your bot once |
| `SMTP_USER`, `SMTP_PASS` | A Gmail app password, for the email copy of alerts |
| `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` | Cloudflare › API tokens (Pages: Edit) |
| `SANITY_PROJECT_ID`, `SANITY_TOKEN` | Added in M3 |

**Done when:** all secrets are set and the Buffer channels show "connected".

---

## M1: Rebrand and launch the site (days 2–4)

**Build:** `web/` in the Keycap brand, live on fossnoobs.com.

**How:**
**Status:** live at fossnoobs.com, hosted on Vercel since 30 Nov 2026 (was Cloudflare Pages; `docs/SETUP-VERCEL.md`). Flat design system and logo since 30 Nov 2026. Left: Search Console (`docs/SETUP-HARDENING.md`).

1. ✅ Map `brand/tokens.json` to Tailwind 4 `@theme` variables, swap the fonts to self-hosted IBM Plex Sans and Mono, and add light and dark themes from the token pairs.
2. ✅ A new `<Logo>` component from the SVG masters, the favicon set from `brand/assets/02-icons-favicons/` in `public/`, plus the manifest and `<head>` snippet.
3. ✅ Keycap-styled buttons (solid lip, pressed state), the keycap pattern on the hero, and terminal-style code blocks.
4. ✅ Per-post OG thumbnail and in-article images from `brand/tools/post_assets.py` (spec file next to each post: `content/posts/<slug>.images.json`). Posts without a thumbnail fall back to `/og-default.png`.
5. ✅ Set `output: 'export'` (Keystatic stays usable locally until M3). `.github/workflows/deploy.yml` builds and runs `wrangler pages deploy` on every push to `main`; `ci.yml` type-checks and builds pull requests. `_headers` (security and caching) and `_redirects` (old WordPress URLs) ship with the site. Connect the domain.
6. Search Console: verify the domain and submit `sitemap.xml`.

**Done when:** fossnoobs.com serves the new brand over HTTPS, Lighthouse mobile is 95+ on Performance, Accessibility and SEO, and an axe scan shows zero violations.

---

## M2: Social test engine, starts the 30-day test (days 3–7)

**Build:** `pipeline/` that makes 7 tips every Sunday and queues them in Buffer, with no CMS needed yet.

**Status:** built (`pipeline/`, `.github/workflows/weekly-tips.yml`). Live posting waits on the secrets in `pipeline/README.md` and the `SOCIAL_LIVE` variable.

**How:**
1. `pipeline/queue/ideas.yml`: a seed list of 60 tip ideas across the 5 pillars (I write the first batch).
2. `pipeline/prompts/tips.md`: instructions for Claude Code. Pick 7 ideas, run each command in Docker (Ubuntu and Fedora), and write `pipeline/out/<week>/tips.json` (hook, slides, command, real output, X post, IG caption, YT title).
3. `pipeline/render/`: Playwright renders the carousel slides and the X image from the brand templates. VHS renders a 1080×1920 Short per tip.
4. Media goes into `web/public/social/<week>/` and deploys with the site, so Buffer can fetch it from a stable public URL.
5. `pipeline/buffer.ts`: creates the posts through the Buffer API, one per channel per day, in fixed time slots. It never queues more than 10 per channel.
6. `pipeline/notify.ts`: a Telegram message plus an email with thumbnails and a link to the Buffer queue.
7. `.github/workflows/weekly-tips.yml`: cron Sunday 00:30 UTC (06:00 IST) → Claude Code action → render → deploy → queue → notify.

**Done when:** a manual run of the workflow puts 7 tips per channel in Buffer, and you get the Telegram and email previews.

**You:** check the first week in Buffer, then reply to comments daily. Log follows, saves and shares in a sheet each Sunday.

---

## M3: Move content to Sanity (days 8–16)

**Build:** `studio/` (Sanity Studio) and a `web/` that reads from Sanity at build time.

**Status:** built. Studio in `studio/` (post schema with brand-voice and length checks), `web/scripts/sync-sanity.mjs` pulls published posts before every build, `studio/scripts/import-posts.mjs` migrates the repo posts, Keystatic removed, deploy listens for the Sanity webhook. Body stays Markdown (not Portable Text) so the renderer and the test-transcript checks keep working. Go-live (browser only; GitHub Actions deploys the Studio and imports the posts): `docs/SETUP-SANITY.md`. Tip approval in Studio moves to M7, when tips get a review step.

**How:**
1. `npm create sanity@latest` in `studio/`. Add the schemas from the plan: `tip`, `post` (with `myNotes` and `testedOn`), `newsletterIssue`, `topicIdea`, `category`, `tag`, `author`, `sponsor`, `siteSettings`.
2. Desk structure: Needs review / Scheduled / Published / Ideas. Validation blocks publishing without alt text or `myNotes`. Deploy with `sanity deploy`.
3. `web/lib/sanity.ts` with GROQ queries replacing `lib/posts.ts` (same `PostMeta` shape). A Portable Text renderer with Shiki, Sanity CDN images, callouts, tables and a verdict box.
4. A migration script moves the existing post. Remove Keystatic.
5. A Sanity publish webhook → GitHub `repository_dispatch` → rebuild and deploy.
6. Switch M2 to read ideas from and write tips to Sanity. Tips now wait for your Approve click in Studio before they go to Buffer.

**Done when:** publishing a post in Studio makes it live on fossnoobs.com within 3 minutes, and the weekly tips appear in Studio for approval.

---

## M4: Newsletter (days 15–16)

**Status:** built. `NewsletterSignup` (plain HTML form to Kit, no JS) at the end of every how-to and on the homepage, `/newsletter` and `/newsletter/thanks` pages, privacy policy section, footer link. Lead magnet: `brand/assets/08-lead-magnets/fossnoobs-linux-cheat-sheet.pdf` (2 pages, only tested commands; rebuild with `brand/tools/cheatsheet_pdf.py`). Kit's free plan has no sequences, so the welcome is the form's incentive email. Go-live: `docs/SETUP-NEWSLETTER.md`; the form id is the repo variable `KIT_FORM_ID`, no code change.

**Build:** a Kit sign-up form site-wide plus a welcome email.

**How:** a Kit form embed component (footer, end of post, tool results) and a `/newsletter` page. The welcome email attaches the cheat-sheet PDF, made from `desktop-4k-cheatsheet` as a printable A4.

**Done when:** a test sign-up gets the welcome email with the PDF.

---

## M5: Interactive tools (days 17–28)

**Build:** three client-side tools at `/tools/*`, static and $0.

**How:**
1. **Command translator** (`/tools/command-translator`): a JSON map of old and Windows commands → modern Linux equivalents, with examples and how-to links. Fuzzy search, and a shareable URL (`?q=ifconfig`).
2. **Distro picker** (`/tools/distro-picker`): 6–8 questions and a weighted score table in JSON → top 3 with reasons and an "install it" link. The result is encoded in the URL.
3. **App alternative finder** (`/tools/alternatives`): JSON of Windows/Mac apps → FOSS alternatives, with tags and install links.
4. Each tool gets its own OG image, `WebApplication` structured data and a newsletter prompt.

**Done when:** all three are live, keyboard-accessible, and every result has a shareable link.

---

## M6: Hardening (days 29–30)

**How:** Lighthouse CI in the deploy workflow, an axe check, a link checker, redirects in `web/vercel.json` for old WordPress URLs found in Search Console, and an uptime monitor (UptimeRobot free).

**Done when:** CI fails on an accessibility or performance regression, and there are no 404s in Search Console.

**Status:** built. PR CI runs Lighthouse CI on 4 pages (accessibility 100, SEO ≥95, performance ≥80, else fail) and an internal link checker (`web/scripts/check-links.mjs`), which also gates every deploy. Axe is covered by Lighthouse's accessibility audits. Left for you: www redirect rule, Search Console, 404 redirects, UptimeRobot (`docs/SETUP-HARDENING.md`).

---

## Gate: day 30

Pass if followers and saves grew week on week in at least 3 of the 4 weeks, and a few tips beat the average by 2× or more. **Pass → M7. Fail →** change pillars and formats, and run another 30-day test with M2 as is.

---

## M7: How-to drafting pipeline (days 31–45)

**Build:** Job 2, which produces 3 tested how-to drafts a week with your experience in them.

**How:**
1. Pick a topic from `topicIdea`, Search Console queries and the top-saved tips.
2. The Telegram bot asks you 3–5 questions; your text or voice answers are saved to `myNotes`.
3. Claude Code researches official docs, runs every step in Docker, and drafts Portable Text with real outputs, a "Tested on" line and an "If it doesn't work" section.
4. A separate fact-check pass, plus an n-gram overlap check against the sources.
5. Images: OG thumbnail, terminal screenshots, comparison graphic.
6. Save as a draft in Studio and send the Telegram and email alert.

**Done when:** a how-to goes from topic to draft in Studio without help, and you publish it after a review of 15 minutes or less.

---

## M8: Publish fan-out, newsletter draft and reports (days 46–60)

**How:**
1. On publish: rebuild, IndexNow ping, and one extra tip that links to the post, queued in Buffer.
2. Friday: compile a `newsletterIssue` draft (best tip, new how-tos, tool spotlight). You paste it into Kit.
3. Monday: a report (followers, saves, sign-ups, tool use, top pages) to Telegram and email. Ideas get re-weighted towards what worked.

**Done when:** a week runs end to end with about 2 hours of your time.

---

## M9: Monetisation (days 61–90)

**How:**
1. A media kit generator: a monthly Action renders a one-page PDF with real numbers.
2. Affiliate programmes (VPS and hosting, Linux hardware, courses). Disclosed links use `rel="sponsored"`.
3. Pitch the first 10 brands from the Advertise page list.
4. AdSense only once how-to traffic is steady (40+ how-tos).

**Done when:** the media kit is out, 10 pitches have been sent, and affiliate links are live.
