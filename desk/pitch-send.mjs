// Stores the pitches in .desk/pitch.json in the desk and sends them to Telegram as one message,
// with ✅ 1 / ✅ 2 / ✅ 3, "3 more" and Skip.
// Usage: node desk/pitch-send.mjs
import { readFileSync } from "node:fs";
import { desk, say } from "./lib.mjs";

const SITE_NAME = { stacknothing: "StackNothing", fossnoobs: "FossNoobs" };
const set = JSON.parse(readFileSync(".desk/pitch.json", "utf8"));
const site = set.site;
const name = SITE_NAME[site] || site;

if (set.none || !set.pitches?.length) {
  await say(`📭 No ${name} pitches today: ${set.none || "nothing good enough"}\n\nSend /pitch ${site} to try again.`);
  process.exit(0);
}

const pitches = set.pitches.slice(0, 3);
const ids = [];
for (const p of pitches) {
  for (const k of ["title", "why_now", "angle", "sources"]) if (!p[k]) throw new Error(`pitch is missing ${k}`);
  const { id } = await desk("/api/pitch", { method: "POST", body: JSON.stringify({ ...p, site }) });
  ids.push(id);
}

const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return u; } };
const blocks = pitches.map((p, i) => [
  `${i + 1}. ${p.title}`,
  `${p.area ? `[${p.area}] ` : ""}${p.why_now}`,
  `You'll learn: ${p.angle}`,
  `Source: ${p.sources[0]} (${host(p.sources[0])})`,
].join("\n"));

await say([`💡 ${name}: pick one for today`, "", blocks.join("\n\n"), "", "Tap a number to write it, make the reel, publish and post it."].join("\n"), {
  disable_web_page_preview: true,
  reply_markup: {
    inline_keyboard: [
      pitches.map((_, i) => ({ text: `✅ ${i + 1}`, callback_data: `go:${ids[i]}` })),
      [
        { text: "🔄 3 different topics", callback_data: `alt:${ids[0]}` },
        { text: "❌ Skip today", callback_data: `skip:${ids[0]}` },
      ],
    ],
  },
});
console.log(`sent ${pitches.length} pitches: ${pitches.map((p) => p.title).join(" | ")}`);
