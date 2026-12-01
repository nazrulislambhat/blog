import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
export { BASE, withBase } from "./base";

const cache = new Map<string, string>();


/**
 * Adds a content hash to a local file URL ("/images/x.webp" -> "/images/x.webp?v=1a2b3c4d"), so when an image is
 * re-rendered under the same name, browsers and the CDN fetch the new file instead of a cached old one.
 * External URLs and missing files are returned unchanged. Server-only (reads public/).
 */
export function versioned(url: string): string;
export function versioned(url: string | null): string | null;
export function versioned(url: string | null): string | null {
  if (!url || !url.startsWith("/") || url.includes("?")) return url;
  const hit = cache.get(url);
  if (hit) return hit;
  const file = path.join(process.cwd(), "public", decodeURIComponent(url));
  let out = url;
  try {
    out = `${url}?v=${crypto.createHash("md5").update(fs.readFileSync(file)).digest("hex").slice(0, 8)}`;
  } catch {
    /* not a local file */
  }
  cache.set(url, out);
  return out;
}
