// Stores .desk/pitch.json in the desk and sends it to Telegram with Go / Another / Skip.
// Usage: node desk/pitch-send.mjs
import { readFileSync } from "node:fs";
import { desk, say } from "./lib.mjs";

const SITE_NAME = { stacknothing: "StackNothing", fossnoobs: "FossNoobs" };
const p = JSON.parse(readFileSync(".desk/pitch.json", "utf8"));
const name = SITE_NAME[p.site] || p.site;

if (p.none) {
  await say(`📭 No ${name} pitch today: ${p.none}\n\nSend /pitch ${p.site} to try again.`);
  process.exit(0);
}
for (const k of ["title", "why_now", "angle", "sources"]) if (!p[k]) throw new Error(`pitch is missing ${k}`);

const { id } = await desk("/api/pitch", { method: "POST", body: JSON.stringify(p) });
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return u; } };
const text = [
  `💡 ${name} pitch for today`,
  "",
  p.title,
  "",
  `Why now: ${p.why_now}`,
  "",
  `The article: ${p.angle}`,
  p.outline?.length ? `\nSections:\n${p.outline.map((o, i) => `${i + 1}. ${o}`).join("\n")}` : "",
  p.hands_on && p.hands_on !== "none" ? `\nHands-on: ${p.hands_on}` : "",
  "",
  `Sources:\n${p.sources.slice(0, 5).map((u) => `${host(u)}: ${u}`).join("\n")}`,
  "",
  "Go writes it, makes the reel, publishes and posts it everywhere.",
].join("\n");
await say(text, {
  reply_markup: {
    inline_keyboard: [[
      { text: "✅ Go", callback_data: `go:${id}` },
      { text: "🔄 Another topic", callback_data: `alt:${id}` },
      { text: "❌ Skip", callback_data: `skip:${id}` },
    ]],
  },
});
console.log(`pitch ${id} sent: ${p.title}`);
