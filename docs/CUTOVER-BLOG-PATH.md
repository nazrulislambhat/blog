# Cut-over: blog.stacknothing.com → stacknothing.com/blog

Order matters: the route goes live first, then the site, so no old link ever lands on a 404.

1. **Proxy on the live route** — Actions → Deploy blog proxy → `attach_route: true`, origin empty.
   stacknothing.com/blog starts serving the blog (still the old build for a minute or two).
2. **Merge `blog-path` into `main`** — Deploy site publishes the /blog build. From this moment
   blog.stacknothing.com/* redirects (301) to stacknothing.com/blog/*.
3. **Check**: stacknothing.com/blog, an article, /blog/rss.xml, /blog/sitemap.xml,
   blog.stacknothing.com/blog/<article> → redirects, fossnoobs.com → redirects, stacknothing.com home unchanged.
4. **Bot**: the next draft's preview link is `…pages.dev/blog/<slug>`; published links are stacknothing.com/blog/<slug>.
5. Delete the test Worker `stacknothing-blog-proxy-test`.

Rollback: Cloudflare → Workers → stacknothing-blog-proxy → Domains & Routes → remove both routes, and revert the merge commit on main.
