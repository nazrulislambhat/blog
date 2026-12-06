// Posts an approved article's social posts through Buffer, after the article is live.
// Usage: node desk/social.mjs <slug>
// Env: BUFFER_API_KEY, BUFFER_SERVICES (default "twitter,linkedin,instagram"),
//      SCHEDULE_AT (optional ISO time: schedule the posts in Buffer instead of posting now),
//      MERGE_SHA (optional: wait for that commit's deploy; otherwise wait for the article URL to load).
// Prints a short report (one line per channel) for the Telegram confirmation.
import { readFileSync, existsSync } from "node:fs";

const slug = process.argv[2];
const key = process.env.BUFFER_API_KEY;
const services = (process.env.BUFFER_SERVICES || "twitter,linkedin,instagram").split(",").map((s) => s.trim());
const d = JSON.parse(readFileSync(`desk/drafts/${slug}.json`, "utf8"));
const url = `https://blog.stacknothing.com/${slug}`;

async function gql(query, variables = {}) {
  const r = await fetch("https://api.buffer.com", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({ query, variables }),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.errors) throw new Error(`Buffer: ${r.status} ${JSON.stringify(j.errors || j).slice(0, 300)}`);
  return j.data;
}

// 1. Wait until the article is live, so the link preview card can be built.
// Wait for the "Deploy site" run of the merge commit (MERGE_SHA) to finish, then give the CDN a moment.
async function isLive() {
  if (!process.env.MERGE_SHA) {
    const r = await fetch(url, { cache: "no-store" }).catch((e) => ({ ok: false, status: e.message }));
    return r.ok ? true : `article ${r.status}`;
  }
  const r = await fetch(`https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}/actions/workflows/deploy.yml/runs?head_sha=${process.env.MERGE_SHA}`, {
    headers: { authorization: `Bearer ${process.env.GH_TOKEN}`, accept: "application/vnd.github+json", "user-agent": "stacknothing-desk" },
  });
  const run = (await r.json()).workflow_runs?.[0];
  if (!run) return "no deploy run yet";
  if (run.status !== "completed") return `deploy ${run.status}`;
  if (run.conclusion !== "success") throw new Error(`deploy ${run.conclusion}`);
  return true;
}
for (let i = 0; i < 40; i++) {
  let live;
  try { live = await isLive(); } catch (e) { console.log(`Deploy failed (${e.message}), nothing posted.`); process.exit(1); }
  console.error(`live check ${i + 1}: ${live}`);
  if (live === true) { await new Promise((res) => setTimeout(res, 20000)); break; }
  if (i === 39) { console.log(`Article not live after 10 minutes, nothing posted: ${url}`); process.exit(1); }
  await new Promise((res) => setTimeout(res, 15000));
}

// 2. Find the connected channels.
const { account } = await gql(`query { account { organizations { id } } }`);
const channels = [];
for (const org of account.organizations) {
  const { channels: cs } = await gql(
    `query { channels(input: { organizationId: ${JSON.stringify(org.id)} }) { id name displayName service isQueuePaused } }`,
  );
  channels.push(...cs.filter((c) => services.includes(c.service)));
}
if (!channels.length) { console.log(`No ${services.join("/")} channels connected in Buffer; nothing posted.`); process.exit(0); }

// 3. Post now. X and LinkedIn: text plus the link, so each network shows the article's preview card.
//    Instagram: the thumbnail as an image post (Instagram captions can't hold clickable links).
function instagramCaption() {
  if (d.instagram_caption) return d.instagram_caption;
  // Older drafts: the approved LinkedIn text, with the link line placed before the hashtags.
  const lines = d.linkedin_post.trim().split("\n");
  const tags = /^#/.test(lines.at(-1)) ? lines.pop() : "";
  while (lines.length && !lines.at(-1).trim()) lines.pop();
  return [...lines, "", "Full article: blog.stacknothing.com (link in bio)", ...(tags ? ["", tags] : [])].join("\n");
}
// X: 280 characters including the link. If the post is too long, drop hashtags from the end, then shorten the text.
function xText() {
  const room = 280 - url.length - 2;
  let t = d.x_post.trim();
  while (t.length > room && /\s#\w+$/.test(t)) t = t.replace(/\s+#\w+$/, "");
  if (t.length > room) t = t.slice(0, room - 1).replace(/\s+\S*$/, "") + "…";
  return `${t}\n\n${url}`;
}
const textFor = (service) =>
  service === "twitter" ? xText() : service === "instagram" ? instagramCaption() : `${d.linkedin_post}\n\n${url}`;
// Article title card, attached to LinkedIn and Instagram posts so the image always shows
// (LinkedIn's link preview isn't reliable). X uses the link card from the page's meta tags.
async function imageUrl() {
  const u = `https://blog.stacknothing.com/images/posts/${slug}.png`;
  const r = await fetch(u); // GET: the Vercel rewrite doesn't answer HEAD
  if (!r.ok) throw new Error(`image not reachable (${r.status}) at ${u}`);
  return u;
}
const image = services.some((x) => x === "instagram" || x === "linkedin") ? await imageUrl().catch((e) => (console.error(e.message), null)) : null;
// The reel, if one was made: Instagram gets it as a Reel (shared to the feed) instead of the title card.
async function reelUrl() {
  if (!existsSync(`web/public/reels/${slug}.mp4`)) return null;
  const u = `https://blog.stacknothing.com/reels/${slug}.mp4`;
  const r = await fetch(u, { headers: { range: "bytes=0-1023" } });
  if (!r.ok) throw new Error(`reel not reachable (${r.status}) at ${u}`);
  return u;
}
const reel = services.includes("instagram") ? await reelUrl().catch((e) => (console.error(e.message), null)) : null;
const create = () => `mutation ($input: CreatePostInput!) {
  createPost(input: $input) { ... on PostActionSuccess { post { id } } ... on MutationError { message } } }`;
const extraFor = (service) => {
  if (service === "instagram" && reel) {
    return {
      // Networks don't take a custom cover image; the cover is picked as a frame of the video (the hook slide).
      assets: [{ video: { url: reel, metadata: { thumbnailOffset: 1500 } } }],
      metadata: { instagram: { type: "reel", shouldShareToFeed: true } },
    };
  }
  if (!image || service === "twitter") return {};
  const assets = [{ image: { url: image, metadata: { altText: `${d.title}: article title card` } } }];
  return service === "instagram" ? { assets, metadata: { instagram: { type: "post", shouldShareToFeed: true } } } : { assets };
};

const report = [];
for (const c of channels) {
  if (c.service === "instagram" && !image && !reel) { report.push(`⚠️ Instagram (${c.displayName || c.name}): skipped, image not reachable`); continue; }
  const base = { channelId: c.id, text: textFor(c.service), schedulingType: "automatic", ...extraFor(c.service) };
  let res;
  const at = process.env.SCHEDULE_AT ? new Date(process.env.SCHEDULE_AT) : null;
  if (at && !(at > new Date())) throw new Error(`SCHEDULE_AT is not in the future: ${process.env.SCHEDULE_AT}`);
  if (at) {
    res = await gql(create(), { input: { ...base, mode: "customScheduled", dueAt: at.toISOString() } });
  } else {
    try {
      res = await gql(create(), { input: { ...base, mode: "shareNow" } });
    } catch (e) {
      // Fallback if shareNow isn't accepted: schedule two minutes from now.
      res = await gql(create(), { input: { ...base, mode: "customScheduled", dueAt: new Date(Date.now() + 120000).toISOString() } });
    }
  }
  const out = res.createPost;
  const name = `${{ twitter: "X", linkedin: "LinkedIn", instagram: "Instagram" }[c.service]} (${c.displayName || c.name})`;
  const when = at ? ` scheduled for ${at.toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })} IST` : "";
  const kind = c.service === "instagram" && reel ? " (reel)" : "";
  report.push(out?.message ? `⚠️ ${name}: ${out.message}` : `✓ ${name}${kind}${when}`);
}
console.log(report.join("\n"));
