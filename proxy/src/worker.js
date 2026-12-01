/**
 * StackNothing blog proxy (Cloudflare Worker)
 *
 * Runs on the routes stacknothing.com/blog and stacknothing.com/blog/* and serves the blog from its Cloudflare Pages project.
 * Paths are passed through unchanged: the Pages build lives under /blog (see web/scripts/nest-out.mjs).
 * Everything else on stacknothing.com is untouched and keeps going to the main site's Worker.
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = new URL(env.ORIGIN || "https://stacknothing-blog.pages.dev");

    const upstream = new URL(url.pathname + url.search, origin);
    const res = await fetch(new Request(upstream, request), { redirect: "manual" });

    // Redirects from Pages point at its own host; keep visitors on stacknothing.com.
    const loc = res.headers.get("location");
    if (loc) {
      const target = new URL(loc, upstream);
      if (target.host === origin.host) {
        const headers = new Headers(res.headers);
        headers.set("location", `${url.origin}${target.pathname}${target.search}`);
        return new Response(res.body, { status: res.status, headers });
      }
    }
    return res;
  },
};
