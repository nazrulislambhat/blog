#!/usr/bin/env node
// Design & copy check for StackNothing (rules: docs/DESIGN-RULES.md).
// Fails (exit 1) on any violation. An intentional exception needs `design-allow: <n>` on the
// same line or the line above.
// Usage: node scripts/check-design.mjs        (run from web/)
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, extname } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname; // web/
const REPO = join(ROOT, "..");

function walk(dir, exts, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, exts, out);
    else if (exts.includes(extname(name))) out.push(p);
  }
  return out;
}

const ui = [
  ...walk(join(ROOT, "app"), [".tsx", ".ts", ".css"]),
  ...walk(join(ROOT, "components"), [".tsx", ".ts"]),
  join(ROOT, "lib/site.ts"),
  join(ROOT, "lib/changelog.ts"),
].filter(existsSync);
const articles = walk(join(ROOT, "content/posts"), [".mdx", ".md"]);
// Social posts are checked only when the bot asks: node scripts/check-design.mjs --social <slug>
const si = process.argv.indexOf("--social");
const social = si > -1 ? [join(REPO, "desk/drafts", `${process.argv[si + 1]}.json`)].filter(existsSync) : [];

const BUZZ = /\b(seamless(ly)?|supercharg\w*|unlock\w*|unleash\w*|effortless(ly)?|elevat(e|es|ing)|empower\w*|game[- ]chang\w*|revolutioni[sz]\w*|cutting[- ]edge|next[- ]level)\b/i;
// Arrows (U+2190–21FF) are handled by rule 1, not as emoji.
const EMOJI = /(?![\u2190-\u21FF\u00A9\u00AE\u2122])\p{Extended_Pictographic}/u;
// Two consecutive sentences of one to three words each, e.g. "Slow site? We fix that."
const FRAGMENTS = /(^\s*|[.?!]\s+|>\s*)([A-Z][\w'’-]*(\s[\w'’-]+){0,2}[.?!])\s*(<br\s*\/?>)?\s*([A-Z][\w'’-]*(\s[\w'’-]+){0,2}[.?!])(\s|$|<|")/;

const problems = [];
const report = (file, line, rule, msg) => problems.push(`${relative(REPO, file)}:${line}  [${rule}] ${msg}`);
const allowed = (lines, i, rule) =>
  [lines[i], lines[i - 1] || ""].some((l) => new RegExp(`design-allow:\\s*${rule}\\b`).test(l));
const isComment = (l) => /^\s*(\/\/|\*|\/\*|\{\/\*)/.test(l);

// ---------- UI code and copy ----------
for (const file of ui) {
  const lines = readFileSync(file, "utf8").split("\n");
  const css = file.endsWith(".css");
  let threeCol = 0;
  lines.forEach((l, i) => {
    const n = i + 1;
    const chk = (rule, cond, msg) => cond && !allowed(lines, i, rule) && report(file, n, rule, msg);
    const comment = isComment(l);

    if (!comment) {
      chk(1, /[→←↵⟶»]|Chevron(Right|Left)/.test(l), "arrow on a button or link (only ↗ for new-tab links, ←/→ in pagination)");
      if (/↗/.test(l)) {
        const near = lines.slice(Math.max(0, i - 12), i + 4).join("\n");
        chk(1, !/target="_blank"/.test(near), "↗ is only for links that open a new tab (add target=\"_blank\")");
      }
      chk(2, /[·•]|&middot;|&bull;/.test(l), "interpunct between words; use a gap or a list");
      chk(4, /bg-clip-text|text-transparent|blur-(2|3)xl/.test(l), "gradient text or blurred blob");
      chk(5, !css && /<em\b|<i\b|(?<!not-)\bitalic\b/.test(l), "italic emphasis in UI copy");
      chk(6, /Sparkles|✨/.test(l), "sparkle icon");
      chk(7, !css && EMOJI.test(l), "emoji in UI");
      chk(8, BUZZ.test(l), `buzzword "${(l.match(BUZZ) || [])[0]}"`);
      chk(9, /padStart\(2|["'>]\s*0[1-9]\.?\s*["'<]/.test(l), "numbered section label (01, 02…)");
      chk(10, /animate-(pulse|ping|bounce)|\binfinite\b/.test(l), "animation that loops forever");
      chk(11, /trusted by|loved by|\bjoin\s+[\d,]+|\d+[kKmM]?\+\s+(users|developers|customers|teams)/i.test(l), "social-proof claim");
      chk(12, /backdrop-blur|rounded-(2xl|3xl|full)|shadow-(lg|xl|2xl)/.test(l), "glass, pill or soft-shadow styling");
      chk(13, /\bborder-[lrtb]-(2|4|8)\b|border-[lrtb]-\[|border-(left|right|top|bottom):\s*[2-9]/.test(l), "thick border on one side");
      chk(16, !css && /\breal\b/i.test(l), 'the word "real"; name the specific thing');
      chk(17, !css && /\b\d+(\.\d+)?%(?!\))|\b\d+[kKmMbB]\+/.test(l) && !/className|style=|width|height|opacity|translate|rootMargin|threshold/.test(l), "unsourced stat in UI copy");
      chk(18, !css && FRAGMENTS.test(l.replace(/className="[^"]*"/g, "")), "fragment sentences; write a whole sentence");
      chk(19, /whileInView|data-aos|fade-?up|IntersectionObserver/.test(l), "scroll-triggered reveal");
      chk(20, /dither|\bgrain\b|\bnoise\b|feTurbulence/i.test(l), "dither, grain or noise");
    }
    if (/grid-cols-3/.test(l)) {
      const ctx = lines.slice(i, i + 3).join(" ");
      if (!/PostCard|posts\.map|related\.map|results|children/.test(ctx)) threeCol++;
      if (threeCol > 1 && !allowed(lines, i, 14)) report(file, n, 14, "more than one 3-column feature grid on this page");
    }
  });
}

// ---------- article prose (code fences skipped) ----------
for (const file of articles) {
  const lines = readFileSync(file, "utf8").split("\n");
  let fence = false;
  lines.forEach((l, i) => {
    if (/^\s*```/.test(l)) { fence = !fence; return; }
    if (fence || i === 0) return;
    const chk = (rule, cond, msg) => cond && !allowed(lines, i, rule) && report(file, i + 1, rule, msg);
    const prose = l.replace(/`[^`]*`/g, "");
    chk(2, /[·•]|&middot;/.test(prose), "interpunct between words");
    chk(6, /✨/.test(prose), "sparkle");
    chk(7, /^\s*([-*]\s*)?(?![\u2190-\u21FF])\p{Extended_Pictographic}/u.test(prose), "emoji used as a bullet or status icon");
    chk(8, BUZZ.test(prose), `buzzword "${(prose.match(BUZZ) || [])[0]}"`);
    chk(5, /^#{1,6}\s.*(\*[^*]+\*|_[^_]+_)/.test(prose), "italic word in a heading");
  });
}

// ---------- social posts written by the bot ----------
for (const file of social) {
  let d;
  try { d = JSON.parse(readFileSync(file, "utf8")); } catch { report(file, 1, "-", "not valid JSON"); continue; }
  // Reel slides are checked like the posts (the code snippet is exempt).
  const reel = d.reel ? { "reel.hook": d.reel.hook, ...Object.fromEntries((d.reel.points || []).map((p, i) => [`reel.points[${i}]`, p])) } : {};
  const texts = { x_post: d.x_post, linkedin_post: d.linkedin_post, instagram_caption: d.instagram_caption, ...reel };
  for (const key of Object.keys(texts)) {
    const t = texts[key];
    if (!t) continue;
    const chk = (rule, cond, msg) => cond && report(file, 1, rule, `${key}: ${msg}`);
    chk(2, /[·•]/.test(t), "interpunct");
    chk(6, /✨/.test(t), "sparkle");
    chk(7, /(^|\n)\s*(?![\u2190-\u21FF])\p{Extended_Pictographic}/u.test(t), "emoji bullet");
    chk(7, key.startsWith("reel.") && /\p{Extended_Pictographic}/u.test(t), "emoji in a reel slide");
    chk(8, BUZZ.test(t), `buzzword "${(t.match(BUZZ) || [])[0]}"`);
    chk(16, /\breal\b/i.test(t), 'the word "real"');
    chk(18, FRAGMENTS.test(t.replace(/#\w+/g, "")), "fragment sentences");
  }
}

if (problems.length) {
  console.error(`check-design: ${problems.length} problem(s). Rules: docs/DESIGN-RULES.md\n`);
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`check-design: ${ui.length} UI files, ${articles.length} articles, ${social.length} social drafts, no problems.`);
