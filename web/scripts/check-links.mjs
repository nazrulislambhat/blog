// Fails the build if any internal link or asset in the static export points at a file that doesn't exist.
// Usage (after `npm run build`): node scripts/check-links.mjs [out]
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.argv[2] || "out");
const htmlFiles = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith(".html")) htmlFiles.push(p);
  }
})(root);

const exists = (u) => {
  const clean = decodeURIComponent(u.split(/[?#]/)[0]).replace(/\/$/, "") || "/";
  if (clean === "/") return fs.existsSync(path.join(root, "index.html"));
  const base = path.join(root, clean);
  return [base, `${base}.html`, path.join(base, "index.html")].some((f) => fs.existsSync(f) && fs.statSync(f).isFile());
};

const broken = new Map();
const attr = /\s(?:href|src)="(\/[^"/][^"]*|\/)"/g;
for (const f of htmlFiles) {
  const html = fs.readFileSync(f, "utf8");
  for (const [, u] of html.matchAll(attr)) {
    if (u.startsWith("//") || u.startsWith("/_next/") || u.startsWith("/cdn-cgi/")) continue;
    if (!exists(u)) broken.set(u, [...(broken.get(u) || []), path.relative(root, f)]);
  }
}

if (broken.size) {
  for (const [u, pages] of broken) console.error(`broken: ${u}  (on ${pages.slice(0, 3).join(", ")}${pages.length > 3 ? ", ..." : ""})`);
  console.error(`${broken.size} broken internal link(s).`);
  process.exit(1);
}
console.log(`check-links: ${htmlFiles.length} pages, no broken internal links.`);
