// Renders the 1200x630 article thumbnail in the brand style and adds it to the post's front matter.
// The background tint comes from the post's category, and the faint pattern is picked from the
// slug, so posts in a category share a colour but still look different from each other.
// Usage: node desk/thumbnail.mjs <slug>
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { chromium } from "playwright";

// Minimal and quiet: a light tint of one brand colour as the background, dark text, a faint
// pattern on the right, and one small accent. Flat colours only (docs/DESIGN-RULES.md).
const INK = "#0A0A0A";

// bg: a light tint of the brand colour; accent: the brand colour itself, used sparingly.
const SCHEMES = {
  blue: { name: "light blue", bg: "#F1EFFB", accent: "#1F01B9" },
  green: { name: "light green", bg: "#F5F8E6", accent: "#7A9418" },
  red: { name: "light red", bg: "#FCEFEC", accent: "#DB4A2B" },
  purple: { name: "light purple", bg: "#F3EFF6", accent: "#3D155F" },
  stone: { name: "off-white", bg: "#F4F4F2", accent: "#1F01B9" },
};

const CATEGORY_SCHEME = {
  javascript: "green",
  typescript: "blue",
  react: "stone",
  nextjs: "stone",
  nodejs: "purple",
  css: "red",
  performance: "red",
  architecture: "stone",
  accessibility: "blue",
  tooling: "purple",
  "deep-dives": "stone",
  "case-studies": "green",
};

const PATTERNS = ["dots", "grid", "lines", "frame"];

const slug = process.argv[2];
const file = `web/content/posts/${slug}.mdx`;
let src = readFileSync(file, "utf8");
const title = (src.match(/^title:\s*["']?(.+?)["']?\s*$/m) || [])[1] || slug;
const cat = (src.match(/^category:\s*([\w-]+)/m) || [])[1] || "";
const font = readFileSync("web/app/fonts/SpaceMono-Bold.woff2").toString("base64");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
// The title keeps to the left 700px; the pattern keeps to the right 380px.
const size = title.length < 30 ? 64 : title.length < 50 ? 52 : title.length < 75 ? 44 : 40;

// Stable hash of the slug, so re-running gives the same picture.
let h = 2166136261;
for (const ch of slug) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
h = Math.imul(h ^ (h >>> 13), 0x5bd1e995) >>> 0;
h = (h ^ (h >>> 15)) >>> 0;
const s = SCHEMES[CATEGORY_SCHEME[cat] || "stone"];
const pattern = process.env.THUMB_PATTERN || PATTERNS[h % PATTERNS.length];

// Patterns stay in the right 380px and are drawn in the text colour at low opacity.
const faint = "rgba(10,10,10,.09)";
const zone = "position:absolute;right:0;top:0;bottom:0;width:380px";
const art = {
  dots: `<div style="${zone};background-image:radial-gradient(${faint} 2px,transparent 2.5px);background-size:24px 24px"></div>`,
  grid: `<div style="${zone};background-image:linear-gradient(${faint} 1px,transparent 1px),linear-gradient(90deg,${faint} 1px,transparent 1px);background-size:48px 48px"></div>`,
  lines: `<div style="${zone};background-image:repeating-linear-gradient(135deg,${faint} 0 1px,transparent 1px 18px)"></div>`,
  frame: `<div style="position:absolute;right:72px;top:72px;width:236px;height:486px;border:1px solid rgba(10,10,10,.16)"></div><div style="position:absolute;right:96px;top:96px;width:236px;height:486px;border:1px solid ${s.accent};opacity:.35"></div>`,
};

const html = `<html><head><style>
@font-face{font-family:SM;src:url(data:font/woff2;base64,${font});font-weight:700}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;position:relative;background:${s.bg};color:${INK};font-family:SM;font-weight:700}
.c{position:relative;height:100%;padding:72px;display:flex;flex-direction:column;justify-content:space-between}
</style></head><body>
${art[pattern]}
<div class="c">
<div style="font-size:28px;letter-spacing:.02em">[ STACKNOTHING ] <span style="color:${s.accent}">/blog</span></div>
<div>
<div style="width:72px;height:6px;background:${s.accent};margin-bottom:28px"></div>
<div style="font-size:${size}px;line-height:1.1;text-transform:uppercase;max-width:700px">${esc(title)}</div>
</div>
<div style="font-size:20px;letter-spacing:.12em;text-transform:uppercase;opacity:.6">${esc(cat.replace(/-/g, " ") || "article")}</div>
</div>
</body></html>`;

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
mkdirSync("web/public/images/posts", { recursive: true });
await page.screenshot({ path: `web/public/images/posts/${slug}.png` });
await browser.close();

src = src.replace(/^thumbnail:.*\n/m, "").replace(/^thumbnailAlt:.*\n/m, "");
src = src.replace(/^---\n([\s\S]*?)\n---/, (_, fm) =>
  `---\n${fm}\nthumbnail: /images/posts/${slug}.png\nthumbnailAlt: ${JSON.stringify(`${title}: article title on a ${s.name} background`)}\n---`);
writeFileSync(file, src);
console.log(`thumbnail: web/public/images/posts/${slug}.png (${CATEGORY_SCHEME[cat] || "stone"}, ${pattern})`);
