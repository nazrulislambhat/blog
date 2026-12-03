// Renders a 1080x1920 reel (MP4, about 20 to 30 seconds) from the "reel" field of desk/drafts/<slug>.json,
// in the StackNothing brand style, plus a poster frame.
// Usage: node desk/reel.mjs <slug>
// Writes web/public/reels/<slug>.mp4 and web/public/reels/<slug>.jpg
import { readFileSync, mkdirSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { chromium } from "playwright";

const slug = process.argv[2];
const d = JSON.parse(readFileSync(`desk/drafts/${slug}.json`, "utf8"));
const reel = d.reel;
if (!reel?.hook || !reel?.points?.length) throw new Error(`desk/drafts/${slug}.json has no reel.hook / reel.points`);

const W = 1080, H = 1920, FPS = 30, FADE = 0.4;
const bold = readFileSync("web/app/fonts/SpaceMono-Bold.woff2").toString("base64");
const regular = readFileSync("web/app/fonts/SpaceMono-Regular.woff2").toString("base64");
const plex = readFileSync("web/app/fonts/IBMPlexSans-Medium.woff2").toString("base64");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const cat = (readFileSync(`web/content/posts/${slug}.mdx`, "utf8").match(/^category:\s*([\w-]+)/m) || [])[1] || "";

const shell = (inner, n, total) => `<html><head><style>
@font-face{font-family:SM;src:url(data:font/woff2;base64,${bold});font-weight:700}
@font-face{font-family:SM;src:url(data:font/woff2;base64,${regular});font-weight:400}
@font-face{font-family:PX;src:url(data:font/woff2;base64,${plex});font-weight:500}
*{margin:0;box-sizing:border-box}
body{width:${W}px;height:${H}px;background:#1F01B9;color:#fff;font-family:SM;font-weight:700;padding:120px 90px 150px;display:flex;flex-direction:column;
background-image:linear-gradient(rgba(255,255,255,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.08) 1px,transparent 1px);background-size:90px 90px}
.top{display:flex;justify-content:space-between;font-size:38px;letter-spacing:.02em}
.top .lime{color:#B2D12E}
.mid{flex:1;display:flex;flex-direction:column;justify-content:center;gap:48px}
.eyebrow{font-size:32px;letter-spacing:.1em;text-transform:uppercase;color:#B2D12E}
.big{font-size:84px;line-height:1.08;text-transform:uppercase}
.num{font-size:120px;color:#B2D12E;line-height:1}
.text{font-family:PX;font-weight:500;font-size:60px;line-height:1.28}
pre{font-family:SM;font-weight:400;font-size:34px;line-height:1.45;background:#0B0050;border:2px solid rgba(255,255,255,.25);padding:44px;white-space:pre-wrap;word-break:break-word}
.bar{display:flex;gap:12px}.bar i{flex:1;height:8px;background:rgba(255,255,255,.25)}.bar i.on{background:#B2D12E}
.foot{font-size:34px;letter-spacing:.06em;text-transform:uppercase;opacity:.9}
</style></head><body>
<div class="top"><span>[ STACKNOTHING ] <span class="lime">/blog</span></span></div>
<div class="mid">${inner}</div>
<div class="bar">${Array.from({ length: total }, (_, i) => `<i class="${i <= n ? "on" : ""}"></i>`).join("")}</div>
</body></html>`;

const slides = [];
slides.push({ secs: 3.5, html: `<div class="eyebrow">${esc(cat.replace(/-/g, " "))}</div><div class="big">${esc(reel.hook)}</div>` });
reel.points.slice(0, 5).forEach((p, i) => {
  slides.push({ secs: 4.2, html: `<div class="num">${String(i + 1).padStart(2, "0")}</div><div class="text">${esc(p)}</div>` });
});
if (reel.code) slides.push({ secs: 5, html: `<div class="eyebrow">${esc(reel.code_caption || "In code")}</div><pre>${esc(reel.code.split("\n").slice(0, 12).join("\n"))}</pre>` });
slides.push({ secs: 3.5, html: `<div class="eyebrow">Full article</div><div class="big">${esc(d.title)}</div><div class="foot">stacknothing.com/blog</div>` });

const dir = `.desk/reel-${slug}`;
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: W, height: H } });
for (const [i, s] of slides.entries()) {
  await page.setContent(shell(s.html, i, slides.length));
  await page.evaluate(() => document.fonts.ready);
  // Shrink text that would overflow the slide.
  await page.evaluate(() => {
    const mid = document.querySelector(".mid");
    for (const el of mid.querySelectorAll(".big,.text,pre")) {
      let size = parseFloat(getComputedStyle(el).fontSize);
      while (mid.scrollHeight > mid.clientHeight && size > 26) el.style.fontSize = `${(size -= 2)}px`;
    }
  });
  await page.screenshot({ path: `${dir}/${i}.png` });
}
await browser.close();

// Stitch the slides with short cross-fades, plus a silent audio track (some apps reject video without one).
mkdirSync("web/public/reels", { recursive: true });
const inputs = slides.flatMap((s, i) => ["-loop", "1", "-t", String(s.secs + FADE), "-i", `${dir}/${i}.png`]);
let chain = "", last = "[0:v]", t = 0;
for (let i = 1; i < slides.length; i++) {
  t += slides[i - 1].secs;
  const out = i === slides.length - 1 ? "[v]" : `[x${i}]`;
  chain += `${last}[${i}:v]xfade=transition=fade:duration=${FADE}:offset=${t.toFixed(2)}${out};`;
  last = out;
}
const total = slides.reduce((a, s) => a + s.secs, 0) + FADE;
execFileSync("ffmpeg", [
  "-y", "-loglevel", "error", ...inputs,
  "-f", "lavfi", "-t", String(total), "-i", "anullsrc=channel_layout=stereo:sample_rate=44100",
  "-filter_complex", `${chain.replace(/;$/, "")};[v]format=yuv420p,fps=${FPS}[vout]`,
  "-map", "[vout]", "-map", `${slides.length}:a`,
  "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-profile:v", "high", "-movflags", "+faststart",
  "-c:a", "aac", "-b:a", "128k", "-shortest",
  `web/public/reels/${slug}.mp4`,
]);
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", `${dir}/0.png`, "-q:v", "3", `web/public/reels/${slug}.jpg`]);
console.log(`reel: web/public/reels/${slug}.mp4 (${slides.length} slides, ${total.toFixed(1)}s)`);
