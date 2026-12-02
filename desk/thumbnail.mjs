// Renders the 1200x630 article thumbnail in the brand style and adds it to the post's front matter.
// Usage: node desk/thumbnail.mjs <slug>
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { chromium } from "playwright";

const slug = process.argv[2];
const file = `web/content/posts/${slug}.mdx`;
let src = readFileSync(file, "utf8");
const title = (src.match(/^title:\s*["']?(.+?)["']?\s*$/m) || [])[1] || slug;
const cat = (src.match(/^category:\s*([\w-]+)/m) || [])[1] || "";
const font = readFileSync("web/app/fonts/SpaceMono-Bold.woff2").toString("base64");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const size = title.length < 34 ? 76 : title.length < 60 ? 60 : 48;

const html = `<html><head><style>
@font-face{font-family:SM;src:url(data:font/woff2;base64,${font});font-weight:700}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#1F01B9;color:#fff;font-family:SM;font-weight:700;padding:72px;display:flex;flex-direction:column;justify-content:space-between;
background-image:linear-gradient(rgba(255,255,255,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.08) 1px,transparent 1px);background-size:60px 60px}
</style></head><body>
<div style="font-size:36px;letter-spacing:.02em">[ STACKNOTHING ] <span style="color:#B2D12E">/blog</span></div>
<div style="font-size:${size}px;line-height:1.06;text-transform:uppercase;max-width:1050px">${esc(title)}</div>
<div style="font-size:24px;letter-spacing:.08em;text-transform:uppercase;opacity:.85">${esc(cat.replace(/-/g, " "))}</div>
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
  `---\n${fm}\nthumbnail: /images/posts/${slug}.png\nthumbnailAlt: ${JSON.stringify(`${title}: article title on a blue background`)}\n---`);
writeFileSync(file, src);
console.log(`thumbnail: web/public/images/posts/${slug}.png`);
