fossnoobs brand asset pack (flat logo, black ground)
=========================================
Full guidelines: the "fossnoobs" design system artifact.

01-logo/              Lockup (light/dark, transparent + on background) and keyless wordmark. SVG masters (text converted to outlines) + 3840px PNGs.
02-icons-favicons/    App icons as SVG + 4096px PNGs; favicon.ico (16/32/48), favicon.svg, apple-touch-icon-180, icon-192/512, maskable-512,
                      site.webmanifest and HEAD-snippet.html (copy into your site's <head>, files go in /public).
04-wallpapers/        Desktop 3840x2160 and mobile 2160x3840: grid dark, grid light, Enter; plus a desktop command cheat sheet.
05-social-profile/    4096x4096 avatars for X, Instagram and YouTube (they crop to a circle; the key sits safely inside it).
06-headers/           X 4500x1500, YouTube 3840x2160 (content inside the centre safe area), LinkedIn 4096x1024, newsletter 2400x800.
07-social-templates/  Instagram carousel cover + tip slide 2160x2700, Shorts/Reels cover 2160x3840, X post image 3200x1800, blog OG 2400x1260.
                      These hold sample text; the pipeline renders new ones from the same layout.

Colours: Desk Grey #E2E8F0 · Night #000000 (black) · Key Ink #1E293B · Keycap White #F8FAFC · Keycap Edge #94A3B8
         Enter Green #16A34A · Enter Deep #15803D · Green on dark #4ADE80 · Old red #B91C1C / #F87171
Fonts:   IBM Plex Mono (logo, commands) + IBM Plex Sans (text). Both SIL Open Font License.

Regenerate everything: python brand/tools/render.py (needs Playwright + Chrome).
