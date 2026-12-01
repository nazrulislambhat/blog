# fossnoobs.com: pending

Last updated 30 Nov 2026. Step-by-step instructions for items 1–5 are in the setup checklist doc
(https://claude.ai/artifact/RpTmnzpKJdo3Nt2QRjNu1v) and in `docs/SETUP-*.md`.

## Done
- Site live on Cloudflare Pages: flat design, five-colour palette, new logo, 10 tested how-tos.
- Sanity: Studio at fossnoobs.sanity.studio, 10 posts imported with current thumbnails, Publish → deploy webhook working.
- AdSense script and `ads.txt` live.
- Socials linked site-wide: Instagram, X and YouTube (@fossnoobs). Mega menu, About/Contact/Advertise (with rates)/Newsletter pages, /stack and /changelog.
- CI quality gates: broken links, accessibility, SEO and performance on every PR; link check on every deploy.

## Decision: move to fossnothing.com (waiting on handles)
Data (1 Dec 2026): Ahrefs DR 1.8, 921 linking sites (mostly low quality); GA Nov 2026 377 users, 9 s average
engagement. Little to keep, so the plan is to move to **fossnothing.com** ("Build your stack with open source.
Pay nothing."), keeping fossnoobs.com renewed as a permanent redirect (no Search Console change-of-address).

Waiting on you: buy fossnothing.com and secure @fossnothing on Instagram, X, YouTube (plus GitHub, Reddit,
LinkedIn, Threads/Bluesky if you can). Then Claude does the full rebrand: plan, site, logo, graphics, templates.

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
5. **Newsletter (Kit), last** (`docs/SETUP-NEWSLETTER.md`):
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
