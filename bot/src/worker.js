/**
 * StackNothing Desk (Cloudflare Worker)
 *
 * - Telegram webhook: notes go into the inbox, buttons trigger GitHub workflows.
 * - Only the owner's chat (TELEGRAM_CHAT_ID) is ever answered.
 * - /api/* is used by GitHub Actions, authenticated with a key derived from the bot token.
 *
 * Secrets: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, BOT_GITHUB_TOKEN. KV binding: DESK.
 */

// Pitch days, in IST: one trending topic is sent at 09:00 for the site of the day.
const PITCH_DAYS = { 1: "fossnoobs", 2: "stacknothing", 4: "fossnoobs", 5: "stacknothing" }; // Mon, Tue, Thu, Fri
const SITE_NAME = { stacknothing: "StackNothing", fossnoobs: "FossNoobs" };
// Sites whose publishing is wired up. Pitches for other sites wait until this lists them.
const READY = (env) => (env.SITES || "stacknothing").split(",").map((s) => s.trim());

const UPTIME_URLS = [
  "https://stacknothing.com/blog",
  "https://stacknothing.com/blog/articles",
  "https://stacknothing.com/blog/rss.xml",
  "https://blog-origin.stacknothing.com/blog/articles",
];

const HELP = [
  "StackNothing Desk",
  "",
  "Mon and Thu at 9:00 IST I pitch a FossNoobs topic, Tue and Fri a StackNothing topic. Tap Go and I write it, make the reel, publish and post it everywhere.",
  "",
  "/pitch stacknothing  or  /pitch fossnoobs  get a pitch now",
  "/pause  stop all pitching and posting",
  "/resume  start again",
  "/status  is anything paused or in progress",
  "",
  "Anything else you send goes into the inbox, and the next pitch for that site can build on it.",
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
    case "/pitch": {
      if (await env.DESK.get("paused")) return say(env, "Paused. Send /resume first.");
      const arg = (text.split(/\s+/)[1] || "stacknothing").toLowerCase().replace(/[^a-z]/g, "");
      const site = arg.startsWith("f") ? "fossnoobs" : "stacknothing";
      if (!READY(env).includes(site)) return say(env, `${SITE_NAME[site]} publishing isn't connected yet.`);
      await dispatch(env, "pitch.yml", { site });
      return say(env, `Looking for a ${SITE_NAME[site]} topic. The pitch arrives here in a few minutes.`);
    }
    case "/draft":
      return say(env, "Drafts now start from a pitch. Send /pitch stacknothing or /pitch fossnoobs.");
  }

  if (cmd) return say(env, "I don't know that command. /help");
  if (msg.voice || msg.audio || msg.video || msg.video_note)
    return say(env, "I can't listen to voice or video yet. Please type it, or send a screenshot.");
  const n = await addNote(env, msg);
  if (!n) return say(env, "I couldn't save that. Send text, a photo or a file.");
  return say(env, `📥 Noted. ${n} item(s) in the inbox.`, { reply_to_message_id: msg.message_id });
}

async function stamp(env, cq, label) {
  await tg(env, "answerCallbackQuery", { callback_query_id: cq.id });
  // Buttons are single-use: remove them and stamp the decision on the message.
  await tg(env, "editMessageReplyMarkup", { chat_id: cq.message.chat.id, message_id: cq.message.message_id, reply_markup: { inline_keyboard: [[{ text: label, callback_data: "noop:0" }]] } });
}

async function onCallback(env, cq) {
  const [action, arg] = (cq.data || "").split(":");
  const nope = (text) => tg(env, "answerCallbackQuery", { callback_query_id: cq.id, text, show_alert: true });
  const paused = await env.DESK.get("paused");

  // Pitches: go / another / skip. arg is the pitch id.
  if (["go", "alt", "skip"].includes(action)) {
    const pitch = await env.DESK.get(`pitch:${arg}`, "json");
    if (!pitch) return nope("That pitch has expired. Send /pitch for a new one.");
    if (action !== "skip" && paused) return nope("Paused. Send /resume first.");
    if (action === "go") {
      await dispatch(env, "produce.yml", { pitch: arg });
      await stamp(env, cq, "✅ Writing it now");
      return say(env, `Writing "${pitch.title}" for ${SITE_NAME[pitch.site]}. Article, reel and social posts usually take 15 to 30 minutes; I'll send the links when it's live.`);
    }
    if (action === "alt") {
      // Turn down every area offered for this site today, so the next three go somewhere else.
      const today = new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
      const offered = (await env.DESK.get(`offered:${pitch.site}`, "json")) || [];
      const areas = [...new Set(offered.filter((o) => o.day === today).map((o) => o.area || o.title))].join(", ");
      await dispatch(env, "pitch.yml", { site: pitch.site, avoid: areas.slice(0, 900) });
      await stamp(env, cq, "🔄 Finding 3 different topics");
      return say(env, "Looking further afield. Three new topics in a few minutes.");
    }
    await stamp(env, cq, "❌ Skipped");
    return say(env, `Skipped. Nothing goes out on ${SITE_NAME[pitch.site]} today.`);
  }

  // Published article: take it down. arg is the pitch id it came from.
  if (action === "down") {
    const pub = await env.DESK.get(`published:${arg}`, "json");
    if (!pub) return nope("I can't find that article any more.");
    await dispatch(env, "desk-action.yml", { action: "takedown", pr: "0", slug: pub.slug, site: pub.site });
    return stamp(env, cq, "🗑 Taking it down");
  }

  // Older draft approvals (pull requests).
  const label = { pub: "✅ Publishing…", drop: "❌ Dropped", edit: "✏️ Waiting for your changes" }[action];
  if (!label || !/^\d+$/.test(arg)) return tg(env, "answerCallbackQuery", { callback_query_id: cq.id, text: "Unknown action" });
  if (action === "pub" && paused) return nope("Paused. Send /resume first.");
  if (action === "pub") await dispatch(env, "desk-action.yml", { action: "publish", pr: arg });
  if (action === "drop") await dispatch(env, "desk-action.yml", { action: "drop", pr: arg });
  if (action === "edit") await env.DESK.put("awaiting_edit", arg, { expirationTtl: 60 * 60 * 24 });
  await stamp(env, cq, label);
  if (action === "edit") await say(env, `What should change in #${arg}? Reply in one message.`);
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
  if (path === "/api/pitch" && request.method === "POST") {
    const pitch = await request.json();
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    await env.DESK.put(`pitch:${id}`, JSON.stringify(pitch), { expirationTtl: 60 * 60 * 24 * 4 });
    // Remember what was offered for three weeks, so pitches don't repeat.
    const key = `offered:${pitch.site}`;
    const day = new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
    const cutoff = Date.now() - 21 * 24 * 3600 * 1000;
    const list = ((await env.DESK.get(key, "json")) || []).filter((o) => o.at > cutoff);
    list.push({ title: pitch.title, area: pitch.area || "", day, at: Date.now() });
    await env.DESK.put(key, JSON.stringify(list.slice(-60)));
    return json({ id });
  }
  if (path.startsWith("/api/offered/") && request.method === "GET") {
    return json((await env.DESK.get(`offered:${path.slice(13)}`, "json")) || []);
  }
  if (path.startsWith("/api/pitch/") && request.method === "GET") {
    const pitch = await env.DESK.get(`pitch:${path.slice(11)}`, "json");
    return pitch ? json(pitch) : new Response("not found", { status: 404 });
  }
  if (path === "/api/published" && request.method === "POST") {
    const { id, ...rest } = await request.json();
    await env.DESK.put(`published:${id}`, JSON.stringify(rest), { expirationTtl: 60 * 60 * 24 * 30 });
    return json({ ok: true });
  }
  return new Response("not found", { status: 404 });
}

// ---------- timers ----------
// Day of the week in IST (UTC+5:30).
const istDay = (ms) => new Date(ms + 5.5 * 3600 * 1000).getUTCDay();

async function pitchOfTheDay(env, ms) {
  const site = PITCH_DAYS[istDay(ms)];
  if (!site || (await env.DESK.get("paused"))) return;
  if (!READY(env).includes(site)) return say(env, `${SITE_NAME[site]} day, but its publishing isn't connected yet, so no pitch today.`);
  try {
    await dispatch(env, "pitch.yml", { site });
  } catch (e) {
    await say(env, `⚠️ Couldn't start today's ${SITE_NAME[site]} pitch: ${e.message}`);
  }
}

async function check(url) {
  try {
    const r = await fetch(`${url}?uptime=${Date.now()}`, { cf: { cacheTtl: 0 }, redirect: "follow" });
    return r.status;
  } catch {
    return 0;
  }
}

async function uptime(env) {
  let failed = [];
  for (let attempt = 0; attempt < 2; attempt++) {
    const codes = await Promise.all(UPTIME_URLS.map(check));
    failed = UPTIME_URLS.map((u, i) => [codes[i], u]).filter(([c]) => c !== 200);
    if (!failed.length) break;
    if (attempt === 0) await new Promise((r) => setTimeout(r, 20000));
  }
  const wasDown = await env.DESK.get("uptime_down");
  if (failed.length && !wasDown) {
    await env.DESK.put("uptime_down", String(Date.now()));
    // A fresh production deploy has fixed every outage so far, so try that straight away.
    let redeploy = "Starting a fresh deploy to fix it.";
    try { await dispatch(env, "deploy.yml", {}); } catch (e) { redeploy = `I couldn't start a redeploy (${e.message}).`; }
    await say(env, `🔴 stacknothing.com/blog is down. These failed twice:\n${failed.map(([c, u]) => `${c || "no answer"} ${u}`).join("\n")}\n\n${redeploy}`);
  }
  if (!failed.length && wasDown) {
    await env.DESK.delete("uptime_down");
    const mins = Math.round((Date.now() - Number(wasDown)) / 60000);
    await say(env, `🟢 stacknothing.com/blog is back up (down for about ${mins} min).`);
  }
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/telegram" && request.method === "POST") return telegram(request, env);
    if (pathname.startsWith("/api/")) return api(request, env, pathname);
    return new Response("StackNothing Desk", { status: 200 });
  },
  async scheduled(event, env, ctx) {
    if (event.cron === "30 3 * * *") ctx.waitUntil(pitchOfTheDay(env, event.scheduledTime));
    else ctx.waitUntil(uptime(env));
  },
};
