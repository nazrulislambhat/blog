# Cloudflare setup

## 1. GitHub secrets

Repo → **Settings → Secrets and variables → Actions**. Keep (or add):

- `CLOUDFLARE_API_TOKEN` — token with *Cloudflare Pages: Edit*
- `CLOUDFLARE_ACCOUNT_ID`

Delete the old `SANITY_*` secrets and the `KIT_FORM_ID` / `ADSENSE_*` variables; nothing uses them now.

## 2. First deploy

**Actions → Deploy site → Run workflow.** The first run creates the `stacknothing-blog` Pages project and deploys to `stacknothing-blog.pages.dev`.

## 3. Custom domain

Workers & Pages → `stacknothing-blog` → **Custom domains** → add `blog.stacknothing.com`. If stacknothing.com's DNS is on Cloudflare, the CNAME is created for you; otherwise add `CNAME blog → stacknothing-blog.pages.dev` at your DNS host.

## 4. Redirect fossnoobs.com

Keep fossnoobs.com renewed and on Cloudflare, then:

1. Workers & Pages → old `fossnoobs` project → **Custom domains** → remove `fossnoobs.com` and `www.fossnoobs.com`. Then delete the `fossnoobs` project.
2. DNS for fossnoobs.com: add proxied (orange cloud) records `A @ 192.0.2.1` and `A www 192.0.2.1` (placeholder IP; the redirect rule answers before the request goes anywhere).
3. fossnoobs.com → **Rules → Redirect Rules → Create rule** → *All incoming requests* → Dynamic → expression `concat("https://blog.stacknothing.com", http.request.uri.path)` → **301** → keep query string.

Old article paths no longer exist, so they will land on the blog's 404 page, which links home and to search.

## 5. Search Console

Add `blog.stacknothing.com` (or the `stacknothing.com` Domain property) and submit `https://blog.stacknothing.com/sitemap.xml`. In the old fossnoobs.com property, use **Change of address** only if Google offers it for the new property; otherwise just leave the 301s in place.
