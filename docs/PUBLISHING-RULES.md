# Publishing rules — stacknothing.com/blog

The bot (StackNothing Desk) follows these rules. The drafting prompts include this file, and the workflows enforce the parts that can be enforced in code.

## Publishing
1. Nothing goes live without the owner's ✅ in Telegram: not the article, not a social post. No answer means nothing happens.
2. A ✏️ change produces a new draft that needs a fresh ✅. Approval never carries over to a changed version.
3. One ✅ approves one article and the social posts shown with it, nothing more.
4. At most one article a day and two or three a week.

## Content
5. Focus: languages and frameworks — JavaScript, TypeScript, React, Next.js, Node.js, CSS/Tailwind — plus frontend performance, architecture, accessibility and tooling. WordPress, WooCommerce and Drupal are out of scope.
6. No invented clients, results, quotes, benchmarks, version numbers or release dates. Every claim comes from the owner's notes, a run the pipeline did itself, or an official source (specs, release notes, official docs).
7. Every number says how it was measured (lab or field, setup, device, date). If a number can't be sourced, it is left out.
8. Client names, URLs, screenshots and anything under NDA are removed before drafting. Anonymise as "a SaaS dashboard", "a React app".
9. Release and feature articles link the official changelog, RFC or docs for every claim.
10. Code samples must be correct for the versions named in the article. Prefer small, runnable examples.
11. A draft only reaches the owner if the site builds, has no broken internal links, and passes the design and copy check (docs/DESIGN-RULES.md), for the article and its social posts.

## Social
12. Posts go only to the @stacknothing accounts, and only with the article they belong to.
13. Three to five relevant hashtags at most, no engagement bait, no tagging people or brands unless the owner approved that exact post.
14. No replies, DMs, likes or follows on the owner's behalf.

## Safety
15. Keys live only in GitHub and Cloudflare secrets, never in chat, logs or the repo.
16. The bot answers only the owner's Telegram account and ignores everyone else.
17. /pause stops all drafting and publishing until /resume.
