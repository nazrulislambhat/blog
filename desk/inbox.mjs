// Fetches the Telegram inbox from the Worker into .desk/ so Claude can read it.
// Usage: node desk/inbox.mjs            -> writes .desk/inbox.md, .desk/notes/*, .desk/inbox.json; prints "paused" if paused
//        node desk/inbox.mjs consume ids -> removes the given note ids
import { mkdirSync, writeFileSync } from "node:fs";
import { extname } from "node:path";
import { desk, downloadTelegramFile } from "./lib.mjs";

if (process.argv[2] === "consume") {
  const ids = process.argv.slice(3).filter(Boolean);
  if (ids.length) await desk("/api/inbox/consume", { method: "POST", body: JSON.stringify({ ids }) });
  console.log(`consumed ${ids.length}`);
  process.exit(0);
}

const { paused } = await desk("/api/state");
if (paused) { console.log("paused"); process.exit(0); }

mkdirSync(".desk/notes", { recursive: true });
const notes = await desk("/api/inbox");
let md = `# Inbox (${notes.length} note${notes.length === 1 ? "" : "s"})\n\nNotes sent by the author from Telegram, oldest first. Each has an id; list the ids you used in draft.json.\n`;
for (const n of notes) {
  md += `\n## ${n.id}\nSent: ${new Date(n.at).toISOString().slice(0, 16).replace("T", " ")} UTC${n.forwarded ? " (forwarded)" : ""}\n\n${n.text || "(no text)"}\n`;
  for (const [i, f] of (n.files || []).entries()) {
    try {
      const { buf, path } = await downloadTelegramFile(f.file_id);
      const name = `${n.id.replace(/[^a-z0-9]/gi, "_")}_${i}${extname(f.name || path) || ".bin"}`;
      writeFileSync(`.desk/notes/${name}`, buf);
      md += `\nAttachment: .desk/notes/${name}${f.name ? ` (original name: ${f.name})` : ""}\n`;
    } catch (e) {
      md += `\nAttachment could not be downloaded: ${e.message}\n`;
    }
  }
}
writeFileSync(".desk/inbox.md", md);
writeFileSync(".desk/inbox.json", JSON.stringify(notes.map((n) => n.id)));
console.log(`inbox: ${notes.length}`);
