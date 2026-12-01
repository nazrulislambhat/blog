/**
 * StackNothing Desk (Cloudflare Worker)
 *
 * - Telegram webhook: notes go into the inbox, buttons trigger GitHub workflows.
 * - Only the owner's chat (TELEGRAM_CHAT_ID) is ever answered.
 * - /api/* is used by GitHub Actions, authenticated with a key derived from the bot token.
 *
 * Secrets: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, BOT_GITHUB_TOKEN. KV binding: DESK.
 */

const HELP = [
  "StackNothing Desk",
  "",
  "Send me anything worth writing about: what broke, what you measured, a link, a screenshot or a report file. It goes into the inbox.",
  "",
  "/inbox  what's waiting",
  "/draft  draft an article now",
  "/pause  stop all drafting and posting",
  "/resume  start again",
  "/status  is anything paused or in progress",
  "/clear  empty the inbox",
].join("\n");

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
const hookSecret = (env) => sha256("hook:" + env.TELEGRAM_BOT_TOKEN);
const apiKey = (env) => sha256("desk:" + env.TELEGRAM_BOT_TOKEN);

async function tg(env, method, body) {
  const r = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  return r.json();
}
const say = (env, text, extra = {}) =>
  tg(env, "sendMessage", { chat_id: env.TELEGRAM_CHAT_ID, text, disable_web_page_preview: true, ...extra });

async function dispatch(env, workflow, inputs) {
  const r = await fetch(`https://api.github.com/repos/${env.GITHUB_REPO}/actions/workflows/${workflow}/dispatches`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${env.BOT_GITHUB_TOKEN}`,
      accept: "application/vnd.github+json",
      "user-agent": "stacknothing-desk",
    },
    body: JSON.stringify({ ref: "main", inputs }),
  });
  if (!r.ok) throw new Error(`GitHub ${r.status}: ${(await r.text()).slice(0, 200)}`);
}

// ---------- inbox ----------
async function listNotes(env) {
  const { keys } = await env.DESK.list({ prefix: "note:" });
  const notes = await Promise.all(keys.map(async (k) => ({ id: k.name, ...(await env.DESK.get(k.name, "json")) })));
  return notes.sort((a, b) => a.at - b.at);
}

async function addNote(env, msg) {
  const note = { at: msg.date * 1000, text: msg.text || msg.caption || "", files: [] };
  if (msg.photo) note.files.push({ kind: "photo", file_id: msg.photo[msg.photo.length - 1].file_id });
  if (msg.document) note.files.push({ kind: "document", file_id: msg.document.file_id, name: msg.document.file_name });
  if (msg.forward_origin || msg.forward_from_chat) note.forwarded = true;
  if (!note.text && !note.files.length) return null;
  await env.DESK.put(`note:${String(note.at).padStart(14, "0")}:${msg.message_id}`, JSON.stringify(note));
  return (await env.DESK.list({ prefix: "note:" })).keys.length;
}

// ---------- telegram ----------
async function onMessage(env, msg) {
  const text = (msg.text || "").trim();
  const cmd = text.startsWith("/") ? text.split(/[\s@]/)[0].toLowerCase() : null;

  // A pending "what should change?" answer takes priority over everything but commands.
  const awaiting = await env.DESK.get("awaiting_edit");
  if (awaiting && !cmd && text) {
    await env.DESK.delete("awaiting_edit");
    await dispatch(env, "desk-action.yml", { action: "revise", pr: awaiting, instructions: text.slice(0, 2000) });
    return say(env, `Got it. Revising draft #${awaiting}; the new version will arrive here for approval.`);
  }

  switch (cmd) {
    case "/start":
    case "/help":
      return say(env, HELP);
    case "/inbox": {
      const notes = await listNotes(env);
      if (!notes.length) return say(env, "Inbox is empty.");
      const lines = notes.map((n, i) => `${i + 1}. ${(n.text || "(file)").replace(/\s+/g, " ").slice(0, 90)}${n.files.length ? " 📎" : ""}`);
      return say(env, `Inbox (${notes.length}):\n\n${lines.join("\n")}`);
    }
    case "/clear": {
      const notes = await listNotes(env);
      await Promise.all(notes.map((n) => env.DESK.delete(n.id)));
      return say(env, `Cleared ${notes.length} note(s).`);
    }
    case "/pause":
      await env.DESK.put("paused", "1");
      return say(env, "⏸ Paused. Nothing will be drafted or published until /resume.");
    case "/resume":
      await env.DESK.delete("paused");
      return say(env, "▶️ Resumed.");
    case "/status": {
      const paused = await env.DESK.get("paused");
      const n = (await env.DESK.list({ prefix: "note:" })).keys.length;
      return say(env, `${paused ? "⏸ Paused" : "▶️ Running"} · ${n} note(s) in inbox${awaiting ? ` · waiting for your changes to #${awaiting}` : ""}`);
    }
    case "/draft":
      if (await env.DESK.get("paused")) return say(env, "Paused. Send /resume first.");
      await dispatch(env, "draft.yml", {});
      return say(env, "Drafting now. It usually takes 5 to 15 minutes; the draft will arrive here for approval.");
  }

  if (cmd) return say(env, "I don't know that command. /help");
  if (msg.voice || msg.audio || msg.video || msg.video_note)
    return say(env, "I can't listen to voice or video yet. Please type it, or send a screenshot.");
  const n = await addNote(env, msg);
  if (!n) return say(env, "I couldn't save that. Send text, a photo or a file.");
  return say(env, `📥 Noted. ${n} item(s) in the inbox.`, { reply_to_message_id: msg.message_id });
}

async function onCallback(env, cq) {
  const [action, pr] = (cq.data || "").split(":");
  const msg = cq.message;
  const label = { pub: "✅ Publishing…", drop: "❌ Dropped", edit: "✏️ Waiting for your changes" }[action];
  if (!label || !/^\d+$/.test(pr)) return tg(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Unknown action" });

  if (action === "pub" && (await env.DESK.get("paused"))) {
    return tg(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Paused. Send /resume first.", show_alert: true });
  }
  if (action === "pub") await dispatch(env, "desk-action.yml", { action: "publish", pr });
  if (action === "drop") await dispatch(env, "desk-action.yml", { action: "drop", pr });
  if (action === "edit") await env.DESK.put("awaiting_edit", pr, { expirationTtl: 60 * 60 * 24 });

  await tg(env, "answerCallbackQuery", { callback_query_id: cq.id });
  // Buttons are single-use: remove them and stamp the decision on the message.
  await tg(env, "editMessageReplyMarkup", { chat_id: msg.chat.id, message_id: msg.message_id, reply_markup: { inline_keyboard: [[{ text: label, callback_data: "noop:0" }]] } });
  if (action === "edit") await say(env, `What should change in #${pr}? Reply in one message.`);
}

async function telegram(request, env) {
  if (request.headers.get("x-telegram-bot-api-secret-token") !== (await hookSecret(env))) return new Response("no", { status: 401 });
  const update = await request.json();
  const msg = update.message || update.edited_message;
  const chatId = String(msg?.chat?.id ?? update.callback_query?.message?.chat?.id ?? "");
  const fromId = String(msg?.from?.id ?? update.callback_query?.from?.id ?? "");
  // Owner only. Everyone else is ignored without a reply.
  if (chatId !== String(env.TELEGRAM_CHAT_ID) || fromId !== String(env.TELEGRAM_CHAT_ID)) return new Response("ok");
  try {
    if (update.callback_query) await onCallback(env, update.callback_query);
    else if (msg) await onMessage(env, msg);
  } catch (e) {
    await say(env, `⚠️ ${e.message}`);
  }
  return new Response("ok");
}

// ---------- api for GitHub Actions ----------
async function api(request, env, path) {
  if (request.headers.get("authorization") !== `Bearer ${await apiKey(env)}`) return new Response("no", { status: 401 });
  const json = (d) => new Response(JSON.stringify(d), { headers: { "content-type": "application/json" } });
  if (path === "/api/state") return json({ paused: !!(await env.DESK.get("paused")) });
  if (path === "/api/inbox" && request.method === "GET") return json(await listNotes(env));
  if (path === "/api/inbox/consume" && request.method === "POST") {
    const { ids = [] } = await request.json();
    await Promise.all(ids.filter((i) => i.startsWith("note:")).map((i) => env.DESK.delete(i)));
    return json({ removed: ids.length });
  }
  return new Response("not found", { status: 404 });
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/telegram" && request.method === "POST") return telegram(request, env);
    if (pathname.startsWith("/api/")) return api(request, env, pathname);
    return new Response("StackNothing Desk", { status: 200 });
  },
};
