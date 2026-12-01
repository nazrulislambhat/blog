# Cloudflare setup — stacknothing.com/blog

## How it fits together

```
visitor ── stacknothing.com/blog/* ──► Worker "stacknothing-blog-proxy" (route, this repo: proxy/)
                                          │  passes the path through unchanged
                                          ▼
                                 Pages project "stacknothing-blog" (web/, built under /blog)
visitor ── stacknothing.com/*  ──────► your main stacknothing.com Worker (unchanged)
visitor ── blog.stacknothing.com/* ──► Pages middleware (web/functions/_middleware.js) ── 301 ──► stacknothing.com/blog/*
```

A route on `stacknothing.com/blog*` is more specific than the main site's, so Cloudflare sends those requests to the proxy
and everything else to the main site.

## Secrets (GitHub → Settings → Secrets and variables → Actions)

- `CLOUDFLARE_API_TOKEN` with:
  - Account › Cloudflare Pages: Edit
  - Account › Workers Scripts: Edit
  - Account › Workers KV Storage: Edit
  - Zone › Workers Routes: Edit — zone `stacknothing.com`
  - Zone › Zone: Read — zone `stacknothing.com`
- `CLOUDFLARE_ACCOUNT_ID`

## Workflows

| Workflow | What it does |
| --- | --- |
| Deploy site | On push to `main`: builds `web/` and deploys the Pages production site |
| Preview branch | Manual, any branch except `main`: deploys a Pages preview (`https://<branch>.stacknothing-blog.pages.dev/blog`) |
| Deploy blog proxy | Manual. Default: deploys `stacknothing-blog-proxy-test` to workers.dev only. With **attach_route**: deploys `stacknothing-blog-proxy` on `stacknothing.com/blog` and `stacknothing.com/blog/*` |

## Keep in place

- The `blog.stacknothing.com` custom domain on the Pages project: it's what answers old links with redirects.
- `fossnoobs.com` redirect rule, pointing at `https://stacknothing.com/blog`.

## Main site (stacknothing.com repo)

- Link to `/blog` from the navigation and footer.
- `robots.txt`: add `Sitemap: https://stacknothing.com/blog/sitemap.xml`.
- Nothing on the main site should use paths under `/blog`; the proxy owns them.

## Search Console

Use a Domain property for `stacknothing.com` (covers every subdomain and path) and submit
`https://stacknothing.com/blog/sitemap.xml`. The 301s from blog.stacknothing.com carry old links over.
