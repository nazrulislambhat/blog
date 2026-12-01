// Cloudflare Pages middleware: blog.stacknothing.com moved to stacknothing.com/blog.
// Requests on the old hostname get a permanent redirect to the matching new URL; everything else
// (the proxy on stacknothing.com/blog*, *.pages.dev previews) is served as usual.
const OLD_HOSTS = new Set(["blog.stacknothing.com", "www.blog.stacknothing.com"]);

export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (!OLD_HOSTS.has(url.hostname)) return next();

  let path = url.pathname;
  if (path === "/blog" || path === "/blog/") path = "/articles"; // old "all writing" page
  else if (path.startsWith("/blog/")) path = path.slice(5); // old article URLs: /blog/<slug> -> /<slug>
  const target = `https://stacknothing.com/blog${path === "/" ? "" : path}${url.search}`;
  return Response.redirect(target, 301);
}
