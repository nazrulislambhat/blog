// Safe to import from client components (no Node APIs).
/** The path the site is served under. Empty: the blog is at the root of blog.stacknothing.com. */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Prefixes a site path with the base path, for places Next doesn't do it automatically:
 * <img>/<Image> src, plain <a href>, icons and the manifest. Don't use it for metadata URLs
 * (metadataBase already contains /blog) or for <Link href> (Next adds it).
 */
export function withBase<T extends string | null>(url: T): T {
  if (!url || !url.startsWith("/") || url.startsWith("//") || url.startsWith(BASE + "/")) return url;
  return (BASE + url) as T;
}
