# fossnoobs.com: Master Plan

Exported 25 Nov 2026. The live version is the Claude doc "fossnoobs.com: Master Plan"; this copy is kept in the repo for reference.

## Summary

fossnoobs is a social-first Linux brand. Daily visual tips on Instagram, X and YouTube Shorts build the audience. A tested how-to blog, 2–3 free interactive tools and a weekly newsletter hold the depth, and brand deals and affiliates pay for it. It all runs for $0 a month on top of the Claude Pro plan.

- **Why social first:** AI summaries now answer most plain how-to searches. On searches with an AI Overview, the top Google result gets [about 58% fewer clicks](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update), and one study of blogs saw [how-to traffic drop 88%](https://www.siegemedia.com/research/blog-ai-content-shift). Learners still follow, save and share good visual tips.
- **Cadence:**
  - 1 tip a day on each social channel
  - 3–5 tested how-tos a week on the blog, each run on a real system, with notes on what broke
  - 1 newsletter a week
- **Step 0 is a 30-day test.** It runs automatically: a weekly job queues a tip a day per channel in Buffer. The rest of the automation is built only if people follow, save and share.
- **Revenue:** brand deals and affiliates first, then newsletter sponsorships. AdSense is a bonus, not the plan.
- **Stack:** Next.js static site on Cloudflare Pages, Sanity Free, GitHub Actions running Claude Code on the Pro plan, Buffer Free for social, and Kit Free for the newsletter.
- **Running cost:** $0 a month, plus the yearly domain renewal.

## Ground rules

Google doesn't penalise AI. It penalises volume without value, so every part of this plan is built to add value at volume.

- **Scaled content abuse.** Since March 2024 this has been a named spam policy; sites that violate it may rank lower or drop out of results entirely, whether the pages are made by AI, people or both ([Google](https://developers.google.com/search/blog/2024/03/core-update-spam-policies)).
- **AI is allowed.** Appropriate use of AI is not against Google's guidelines, but mass-producing pages without added value may violate the spam policy ([Google AI content guidance](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)).
- **What gets rewarded:** clear who/how/why, with accurate bylines.
- **AdSense:** "low value content" is the most common rejection.

The rules the pipeline follows:

1. **Add something.** Every post includes something the sources lack: tested commands, newer versions checked against official docs, original diagrams, or a comparison.
2. **Sources are for research only.** Never reworded paragraph by paragraph; their images are never reused.
3. **No made-up people.** Every post reads "By fossnoobs · Reviewed by [owner]". No fake staff, headshots or credentials.
4. **A human approves every post.** Nothing publishes itself.
5. **Ads are disclosed.** Sponsored posts are labelled; paid and affiliate links use `rel="sponsored"`.

## Brand

fossnoobs is the Enter key: an orange square with a black return arrow that says "run it, it works". Flat design, black ground, blue hairlines. The full brand book is [`brand/BRAND.md`](../brand/BRAND.md), the tokens are in [`brand/tokens.json`](../brand/tokens.json), and the assets are in `brand/assets/`.

- **Name:** always lowercase "fossnoobs"; handle @fossnoobs.
- **Positioning:** the tested Linux how-to site. Every how-to is run on a real system, shows real output, says which version it was tested on, and covers what to do when it breaks.
- **Tagline:** "Linux how-tos, tested for humans."
- **Colours (only these five):** Blue #3626A7, Black #0D0106, Light blue #657ED4, Orange #FF331F (brand), White #FBFBFF.
- **Type:** IBM Plex Mono (logo, commands) + IBM Plex Sans (text).

## Tech architecture

Sanity holds the content, Next.js renders it, and GitHub Actions does all the automated work. Your approval or publish is the only trigger that sends anything out.

```
Sources (RSS, docs, Search Console)
   → Drafting pipeline (GitHub Actions weekly, Claude Code on Pro, Docker tests)
   → Sanity drafts (tips + how-tos, images, social copy)
   → YOU review in Studio and approve/publish
        → Publish webhook → GitHub Actions
             → fossnoobs.com static rebuild on Cloudflare Pages → Google + Bing (sitemap, IndexNow)
             → Buffer queue (free plan, API) → X, Instagram, YouTube Shorts
```

| Component | Tool | Role | Cost |
| --- | --- | --- | --- |
| Frontend | Next.js 16 + React 19 + Tailwind 4, static export | Blog, tools, newsletter sign-up, SEO, RSS | $0 |
| Interactive tools | Client-side React pages | Distro picker, command translator, app-alternative finder | $0 |
| CMS | Sanity Free, Studio at fossnoobs.sanity.studio | Posts, tips, experience notes, social copy, newsletter drafts | $0 |
| Hosting | Cloudflare Pages | Static requests are free and unlimited | $0 |
| Automation | GitHub Actions | Drafting, social job, builds, newsletter draft | $0 |
| AI | Claude Code GitHub Action with `CLAUDE_CODE_OAUTH_TOKEN` (Pro) | Research, drafting, fact-check, social copy | $0 extra |
| Images | Playwright + HTML templates (`brand/tools/`) | Carousels, thumbnails, X images | $0 |
| Video | VHS (Charm) | Scripted terminal sessions → MP4 for Shorts/Reels | $0 |
| Social | Buffer Free + Buffer API | Queues and publishes to X, Instagram, YouTube | $0 |
| Newsletter | Kit Free (up to 10,000 subscribers) | Weekly email | $0 |
| Alerts | Telegram bot + email | Drafts ready, experience questions | $0 |
| Email | Cloudflare Email Routing | hello@ / partners@ → Gmail | $0 |
| Analytics | Search Console + Cloudflare Web Analytics + platform insights | Weekly | $0 |

## Sanity content model

| Type | Key fields | Notes |
| --- | --- | --- |
| `tip` | title, hook (≤ 60 chars), command, output, explanation, pillar, slides[], vhsTape, xPost, igCaption, ytTitle, status (idea → drafted → approved → queued → posted), bufferPostIds | The daily social unit |
| `post` | title, slug, excerpt, postType (how-to / how to fix / how to switch / comparison), testedOn, publishedAt, updatedAt, category, tags, mainImage + alt, body (Portable Text), faq[] | Code, image, callout, table, verdict blocks |
| `post` (experience) | myNotes, testedOn, myScreenshots[] | Required before publishing |
| `post` (pipeline) | stage, sources[], factCheck, aiAssisted, sponsored | Shown in the review view |
| `newsletterIssue` | number, subject, intro, items[], toolSpotlight, sponsor, status | Drafted every Friday |
| `topicIdea` | keyword/question, format, sourceUrls[], priority, status | The queue |
| `category` / `tag` | title, slug, description, pillar, asks[] | 5 pillars + 7 topics (see Clusters) |
| `author` | name, slug, bio, image | Brand author + the owner as reviewer |
| `sponsor` | name, url, logo, disclosure, deal notes | Brand deals |
| `siteSettings` | tagline, social links, newsletter form ID, featured post | Singleton |

## Automation pipeline

About 2 hours a week of human time: adding experience and approving.

- **Job 1: weekly social batch** (Sunday 06:00 IST). 7 tips with real command output tested in Docker → carousel (Playwright), Short (VHS) and X image → social copy → Sanity drafts → you approve → Buffer, one a day per channel; a daily top-up respects Buffer Free's 10-post queue.
- **Job 2: how-to drafts** (Mon/Wed/Fri). Pick a how-to idea → Telegram asks you 3–5 questions → research + Docker-tested steps → draft with "Tested on" and "If it doesn't work" → fact-check + originality check → images → draft in Studio; publishing is blocked until `myNotes` is filled.
- **Job 3: on publish.** Rebuild and deploy (2–3 min), one extra tip linking to the post, IndexNow.
- **Job 4: newsletter draft** (Friday). You paste it into Kit and schedule it for Saturday.
- **Job 5: weekly report and refresh** (Monday), to Telegram and email.

## Social media

One how-to tip a day on X, Instagram and YouTube Shorts via Buffer Free.

| Channel | Format | Cadence | Goal |
| --- | --- | --- | --- |
| Instagram | Carousel, 5–7 slides (Reels later) | 1/day | Saves and shares |
| YouTube Shorts | 15–30s terminal recording (VHS) | 1/day | Reach |
| X | Post with image; thread per blog how-to | 1–2/day | Conversation, links |

Pillars: how to do X in one command · old vs new · how to fix it · switching from Windows/Mac · quiz/poll.

Buffer Free: 3 channels, 10 scheduled posts per channel at a time, API on every plan (1 key, 1,000 requests per channel per 30 days), media fetched from a public link.

Growth habits (manual, ~20 min/day): reply to every comment, answer beginner questions on Reddit with the tip image, never automate likes, follows or replies, and shift each week's batch towards the pillar with the most saves.

## Blog, tools and newsletter

**A fossnoobs how-to:** answer first · "Tested on Ubuntu 24.04 and Fedora, [date]" with real output after every step · an "If it doesn't work" section with the 3–5 errors people actually hit · a short "what's going on" explanation · the owner's notes.

**Clusters (site categories).** Five pillars every how-to, tip and newsletter item maps to: **Command Line · Fix It · Switching to Linux · Open Source Apps · Homelab & Self-Hosting**. Seven supporting topics: Distros · Desktop & Customisation · Hardware & Drivers · Networking & SSH · Security & Privacy · Shell Scripting & Automation · Gaming on Linux. Each how-to links to its pillar and 2–3 siblings. A category page stays `noindex` and out of the sitemap until it has 3 how-tos. `/topics` lists them all. Source of truth: `web/lib/site.ts`.

**Tools:** command translator, distro picker, app alternative finder.

**Newsletter "fossnoobs weekly"** on Kit Free, every Saturday, with the cheat-sheet PDF as the sign-up reward.

**SEO:** titles and descriptions, canonical URLs, `BlogPosting` and breadcrumb data (built); `FAQPage` to add; trust pages built. Off-page: Reddit/Stack Exchange answers, and telling open source projects about beginner how-tos.

## Monetisation

| Stream | Start | How it works |
| --- | --- | --- |
| Affiliate links | Month 2 | Inside how-tos where the product is the natural next step; labelled |
| Brand deals (social) | Month 2–3 | Sponsored carousels, Shorts, threads; disclosed |
| Brand deals (blog + tools) | Month 3+ | Sponsored how-tos, "tool of the week" |
| Newsletter sponsorships | Month 3–4 | One sponsor slot per issue |
| AdSense | Month 4+ | 2 in-content units, a bonus |

A monthly media kit generator builds a one-page PDF with real numbers only.

## Budget

$0/month: Sanity Free, Cloudflare Pages, Claude Code on Pro, Buffer Free, Kit Free, VHS, GitHub Actions free minutes, Cloudflare Email Routing, free analytics, Telegram. The only bill is the domain renewal once a year.

Guardrails: jobs stop cleanly at Pro limits and resume; drafting pauses at 4 waiting drafts; builds only on publish; Sanity alert at 70%; Buffer queue check before each add.

## Roadmap and KPIs (revised 1 Dec 2026: park + 90-day experiment)

AI search answers most simple how-to questions, so a traffic-and-ads blog is a weak bet. The rebrand to
fossnothing.com is **cancelled**. FossNoobs runs in two modes:

1. **Parked site.** fossnoobs.com stays live as is (costs nothing to run) and doubles as a portfolio piece for
   StackNothing and nazrulislam.dev. New articles only when there is something genuinely tested to say.
2. **90-day social experiment on autopilot.** The weekly tested-tips pipeline posts to the existing @fossnoobs
   Instagram, X and YouTube through Buffer. Owner time: about 1 hour a week (glance at the preview, approve).

Day 0 is the first week the pipeline posts for real (`SOCIAL_LIVE=true`).

| Check | What we look at |
| --- | --- |
| Day 30 | Are followers and saves growing week on week? Which tip formats beat the average? |
| Day 60 | Keep only the formats that work; drop the rest. |
| Day 90 | Kill-or-continue decision. |

**Continue past day 90 only if at least one is true:** 1,000+ followers on any one platform, 5,000+ site visits
a month, or at least one genuine sponsor or partnership enquiry. Otherwise stop posting, keep the site parked,
and spend the time on StackNothing and products.

## Risks

| Risk | What we do |
| --- | --- |
| Social test doesn't take off | Change pillars/formats and re-test before building more |
| AI summaries answer simple how-tos | Real output, "Tested on", "If it doesn't work"; one-liners live on social |
| Google treats the blog as scaled content | Review gate, required notes, original testing, pruning |
| AI gets a command wrong | Docker tests, fact-check pass, sources |
| Owner's input becomes a bottleneck | 5-minute voice answers; batch skipped, never published without review |
| Pro usage limits | Weekly batching; pause and resume |
| Buffer or Kit changes its free plan | Each is one small module |

Decided: byline "By fossnoobs · Reviewed by [owner]"; alerts on Telegram and email; the 30-day test runs automatically through Buffer; logo = flat orange Enter mark + FOSSNOOBS in spaced mono capitals.
