// Renders the 1200x630 article thumbnail in the brand style and adds it to the post's front matter.
// The colour scheme comes from the post's category, and the pattern is picked from the slug,
// so every post in a category shares a colour but posts still look different from each other.
// Usage: node desk/thumbnail.mjs <slug>
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { chromium } from "playwright";

// Brand colours only (docs/DESIGN-RULES.md): solid fills, no gradients, no grain.
const C = {
  blue: "#1F01B9",
  black: "#0A0A0A",
  white: "#FFFFFF",
  green: "#B2D12E",
  red: "#DB4A2B",
  purple: "#3D155F",
};

// bg: background, ink: text and pattern lines, accent: highlights and shapes.
const SCHEMES = {
  blue: { name: "blue", bg: C.blue, ink: C.white, accent: C.green },
  black: { name: "black", bg: C.black, ink: C.white, accent: C.green },
  ember: { name: "black", bg: C.black, ink: C.white, accent: C.red },
  paper: { name: "white", bg: C.white, ink: C.black, accent: C.blue },
  chalk: { name: "white", bg: C.white, ink: C.black, accent: C.red },
  lime: { name: "green", bg: C.green, ink: C.black, accent: C.blue },
  plum: { name: "purple", bg: C.purple, ink: C.white, accent: C.green },
  brick: { name: "red", bg: C.red, ink: C.white, accent: C.black },
};

const CATEGORY_SCHEME = {
  javascript: "lime",
  typescript: "blue",
  react: "black",
  nextjs: "paper",
  nodejs: "plum",
  css: "brick",
  performance: "ember",
  architecture: "chalk",
  accessibility: "blue",
  tooling: "plum",
  "deep-dives": "black",
  "case-studies": "ember",
};

// A short code glyph per category, used by the "glyph" pattern.
const GLYPH = {
  javascript: "{ }",
  typescript: "<T>",
  react: "</>",
  nextjs: "/app",
  nodejs: "$_",
  css: "#{}",
  performance: "ms",
  architecture: "[ ]",
  accessibility: "a11y",
  tooling: ">_",
  "deep-dives": "...",
  "case-studies": "[SN]",
};

const PATTERNS = ["grid", "dots", "stripes", "blocks", "squares", "glyph"];

const slug = process.argv[2];
const file = `web/content/posts/${slug}.mdx`;
let src = readFileSync(file, "utf8");
const title = (src.match(/^title:\s*["']?(.+?)["']?\s*$/m) || [])[1] || slug;
const cat = (src.match(/^category:\s*([\w-]+)/m) || [])[1] || "";
const font = readFileSync("web/app/fonts/SpaceMono-Bold.woff2").toString("base64");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
// The title keeps to the left 700px; the pattern keeps to the right 380px.
const size = title.length < 30 ? 72 : title.length < 50 ? 58 : title.length < 75 ? 48 : 42;

// Stable hash of the slug, so re-running gives the same picture.
let h = 2166136261;
for (const ch of slug) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
h = Math.imul(h ^ (h >>> 13), 0x5bd1e995) >>> 0;
h = (h ^ (h >>> 15)) >>> 0;
const s = SCHEMES[CATEGORY_SCHEME[cat] || "blue"];
const pattern = process.env.THUMB_PATTERN || PATTERNS[h % PATTERNS.length];

// Line colour for background patterns: the text colour, faint.
const line = s.ink === C.white ? "rgba(255,255,255,.10)" : "rgba(10,10,10,.10)";
const box = (x, y, w, fill) =>
  `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${w}px;border:6px solid ${s.ink};background:${fill};box-shadow:14px 14px 0 ${s.ink}"></div>`;

const glyph = GLYPH[cat] || "{ }";
const glyphSize = Math.min(220, Math.floor(330 / (0.6 * glyph.length)));

const art = {
  grid: `<div style="position:absolute;inset:0;background-image:linear-gradient(${line} 2px,transparent 2px),linear-gradient(90deg,${line} 2px,transparent 2px);background-size:60px 60px"></div>
    <div style="position:absolute;right:120px;top:120px;width:120px;height:120px;background:${s.accent}"></div>`,
  dots: `<div style="position:absolute;inset:0;background-image:radial-gradient(${line.replace(".10", ".28")} 3px,transparent 3.5px);background-size:30px 30px"></div>
    <div style="position:absolute;right:-90px;top:-90px;width:380px;height:380px;border-radius:50%;background:${s.accent}"></div>`,
  stripes: `<div style="position:absolute;right:0;top:0;bottom:0;width:340px;background:repeating-linear-gradient(135deg,${s.accent} 0 22px,transparent 22px 52px)"></div>`,
  blocks: `${box(820, 70, 230, s.accent)}${box(930, 230, 170, s.bg)}${box(860, 360, 110, s.accent)}`,
  squares: [0, 1, 2, 3]
    .map((i) => `<div style="position:absolute;right:${-60 + i * 50}px;bottom:${-60 + i * 50}px;width:${420 - i * 100}px;height:${420 - i * 100}px;border:6px solid ${i % 2 ? s.ink : s.accent}"></div>`)
    .join(""),
  glyph: `<div style="position:absolute;right:56px;bottom:64px;font-size:${glyphSize}px;line-height:1;color:transparent;-webkit-text-stroke:5px ${s.accent};letter-spacing:-.04em">${esc(glyph)}</div>`,
};

const html = `<html><head><style>
@font-face{font-family:SM;src:url(data:font/woff2;base64,${font});font-weight:700}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;position:relative;background:${s.bg};color:${s.ink};font-family:SM;font-weight:700}
.c{position:relative;height:100%;padding:72px;display:flex;flex-direction:column;justify-content:space-between}
</style></head><body>
${art[pattern]}
<div class="c">
<div style="font-size:36px;letter-spacing:.02em">[ STACKNOTHING ] <span style="color:${s.accent}">/blog</span></div>
<div style="font-size:${size}px;line-height:1.08;text-transform:uppercase;max-width:700px">${esc(title)}</div>
<div style="font-size:24px;letter-spacing:.08em;text-transform:uppercase"><span style="background:${s.accent};color:${s.bg === s.accent ? s.ink : s.bg};padding:6px 14px">${esc(cat.replace(/-/g, " ") || "article")}</span></div>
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
console.log(`thumbnail: web/public/images/posts/${slug}.png (${CATEGORY_SCHEME[cat] || "blue"}, ${pattern})`);
