// Sends a draft to Telegram for approval.
// Usage: node desk/notify.mjs <slug> <pr-number> <preview-url> [revised]
import { readFileSync } from "node:fs";
import { say } from "./lib.mjs";

const [slug, pr, preview, revised] = process.argv.slice(2);
const d = JSON.parse(readFileSync(`desk/drafts/${slug}.json`, "utf8"));
const url = `${preview.replace(/\/$/, "")}/blog/${slug}`;

const social = [
  `📣 Social posts for #${pr} (go out only if you approve)`,
  "",
  "X:",
  d.x_post,
  "",
  "LinkedIn:",
  d.linkedin_post,
].join("\n");
await say(social);

const lines = [
  `${revised ? "✏️ Revised draft" : "📝 New draft"} #${pr}`,
  "",
  d.title,
  "",
  d.summary,
  "",
  `Source: ${d.source}`,
  d.sources?.length ? `References:\n${d.sources.slice(0, 6).map((s) => "• " + s).join("\n")}` : "",
  "",
  `Preview: ${url}`,
].filter((l, i, a) => l !== "" || a[i - 1] !== "");
await say(lines.join("\n"), {
  reply_markup: {
    inline_keyboard: [[
      { text: "✅ Publish", callback_data: `pub:${pr}` },
      { text: "✏️ Change", callback_data: `edit:${pr}` },
      { text: "❌ Drop", callback_data: `drop:${pr}` },
    ]],
  },
});
console.log("sent");
