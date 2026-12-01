# fossnoobs.com: pending

Last updated 30 Nov 2026. Step-by-step instructions for items 1–5 are in the setup checklist doc
(https://claude.ai/artifact/RpTmnzpKJdo3Nt2QRjNu1v) and in `docs/SETUP-*.md`.

## Done
- Site live on Cloudflare Pages: flat design, five-colour palette, new logo, 10 tested how-tos.
- Sanity: Studio at fossnoobs.sanity.studio, 10 posts imported with current thumbnails, Publish → deploy webhook working.
- AdSense script and `ads.txt` live.
- Socials linked site-wide: Instagram, X and YouTube (@fossnoobs). Mega menu, About/Contact/Advertise (with rates)/Newsletter pages, /stack and /changelog.
- CI quality gates: broken links, accessibility, SEO and performance on every PR; link check on every deploy.

## Decision (1 Dec 2026): no rebrand. Park the site + 90-day social experiment
fossnothing.com is cancelled. fossnoobs.com stays live as a parked site and portfolio piece. A 90-day,
mostly automatic social experiment decides whether to keep going (rules in `docs/PLAN.md`, Roadmap).

To start the experiment (about 20 minutes, then ~1 hour a week):
- [ ] Buffer account; connect Instagram (Creator/Business), X and YouTube @fossnoobs
- [ ] GitHub secrets: `BUFFER_API_KEY`, `CLAUDE_CODE_OAUTH_TOKEN` (from `claude setup-token`), `TELEGRAM_BOT_TOKEN` (+ message the bot once so the chat ID can be found)
- [ ] First run in preview mode (Actions → Weekly tips), check the output, then set the variable `SOCIAL_LIVE=true`: that is day 0
- [ ] Link fossnoobs.com from stacknothing.com and nazrulislam.dev as a portfolio project

## Your to-do, in order
1. **Delete the Sanity import token.** Sanity → API → Tokens → delete `github-import`; GitHub → Settings → Secrets → delete `SANITY_WRITE_TOKEN`. (Re-create both only when images are regenerated, then run *Deploy Sanity Studio* with "Replace post thumbnails".)
2. **Cloudflare clean-up after Vercel** (`docs/SETUP-CLOUDFLARE.md`):
   - [ ] Domain and project removed from Vercel
   - [ ] Nameservers are Cloudflare's (email to hello@/partners@ depends on it)
   - [ ] fossnoobs.com and www.fossnoobs.com **Active** under Pages → fossnoobs → Custom domains
3. **Hardening** (`docs/SETUP-HARDENING.md`):
   - [ ] www → fossnoobs.com redirect rule
   - [ ] Google Search Console verified, sitemap submitted
   - [ ] UptimeRobot monitor
   - [ ] In 1–2 weeks: send the Search Console 404 list so old WordPress URLs get redirected
4. **AdSense:**
   - [ ] 3 ad units created; numbers set as repo variables `ADSENSE_SLOT_RAIL`, `ADSENSE_SLOT_END`, `ADSENSE_SLOT_LISTING` (or pasted to Claude)
   - [ ] EU/UK consent message published
5. **Newsletter (Kit), optional for now** (`docs/SETUP-NEWSLETTER.md`):
   - [ ] Kit account + sending domain verified
   - [ ] Form with redirect to /newsletter/thanks and the cheat-sheet PDF
   - [ ] Repo variable `KIT_FORM_ID` set, site redeployed, test sign-up works

## Keep in mind
- **Advertise rates** live in `web/lib/site.ts` (`rateCard`): launch prices, change any time.
- **Changelog** lives in `web/lib/changelog.ts`: add an entry for each visible change.

## Not started
- **M5: interactive tools** (command translator, distro picker, app-alternative finder). Nothing needed from you.
- **Social / 30-day test (M2):** accounts exist (@fossnoobs); still needed: Buffer + secrets (`pipeline/README.md`), then the `SOCIAL_LIVE` variable.
- **Plan changes:** you want to change the master plan (`docs/PLAN.md`); say what's different.
