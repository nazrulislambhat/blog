// Records a published article in the desk and sends the owner the links, with a "Take it down" button.
// Usage: node desk/done.mjs <pitch-id> <site> <slug> <url> <social-report-file>
import { readFileSync, existsSync } from "node:fs";
import { desk, say } from "./lib.mjs";

const [id, site, slug, url, reportFile] = process.argv.slice(2);
const report = reportFile && existsSync(reportFile) ? readFileSync(reportFile, "utf8").trim() : "(no social report)";
await desk("/api/published", { method: "POST", body: JSON.stringify({ id, site, slug, url }) });
const name = { stacknothing: "StackNothing", fossnoobs: "FossNoobs" }[site] || site;
await say([`🚀 Live on ${name}`, "", url, "", "Social:", report].join("\n"), {
  reply_markup: { inline_keyboard: [[{ text: "🗑 Take it down", callback_data: `down:${id}` }]] },
});
console.log("sent");
