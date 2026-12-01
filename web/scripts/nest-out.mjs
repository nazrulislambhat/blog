// After `next build`: moves the static export into out/blog/ so Cloudflare Pages serves it at /blog/…,
// the same paths it has on stacknothing.com/blog (the proxy Worker forwards paths unchanged).
// _headers and _redirects stay at the root (Pages reads them there); 404.html is copied to the root.
import fs from "node:fs";
import path from "node:path";

const out = path.resolve("out");
const base = "blog";
const dest = path.join(out, base);
if (fs.existsSync(path.join(dest, "_next"))) { console.log("nest-out: already nested"); process.exit(0); }

const keep = new Set(["_headers", "_redirects"]);
const tmp = path.join(path.dirname(out), `.out-${Date.now()}`);
fs.mkdirSync(tmp);
for (const name of fs.readdirSync(out)) if (!keep.has(name)) fs.renameSync(path.join(out, name), path.join(tmp, name));
fs.renameSync(tmp, dest);

// /blog itself: Pages serves blog.html for /blog (no trailing-slash redirect).
fs.renameSync(path.join(dest, "index.html"), path.join(out, `${base}.html`));
if (fs.existsSync(path.join(dest, "404.html"))) fs.copyFileSync(path.join(dest, "404.html"), path.join(out, "404.html"));
console.log(`nest-out: site moved to out/${base}/`);
