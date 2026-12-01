// Shared helpers for the desk scripts (run in GitHub Actions).
import { createHash } from "node:crypto";

export const TG = process.env.TELEGRAM_BOT_TOKEN;
export const CHAT = process.env.TELEGRAM_CHAT_ID;
export const DESK_URL = process.env.DESK_URL;
const apiKey = () => createHash("sha256").update("desk:" + TG).digest("hex");

export async function tg(method, body) {
  const r = await fetch(`https://api.telegram.org/bot${TG}/${method}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const j = await r.json();
  if (!j.ok) throw new Error(`Telegram ${method}: ${j.description}`);
  return j.result;
}

export const say = (text, extra = {}) =>
  tg("sendMessage", { chat_id: CHAT, text: text.slice(0, 4096), disable_web_page_preview: true, ...extra });

export async function desk(path, init = {}) {
  const r = await fetch(DESK_URL + path, {
    ...init,
    headers: { authorization: `Bearer ${apiKey()}`, "content-type": "application/json", ...(init.headers || {}) },
  });
  if (!r.ok) throw new Error(`Desk ${path}: ${r.status}`);
  return r.json();
}

export async function downloadTelegramFile(fileId) {
  const f = await tg("getFile", { file_id: fileId });
  const r = await fetch(`https://api.telegram.org/file/bot${TG}/${f.file_path}`);
  return { buf: Buffer.from(await r.arrayBuffer()), path: f.file_path };
}
