// Posts an approved article's social posts through Buffer, after the article is live.
// Usage: node desk/social.mjs <slug>
// Env: BUFFER_API_KEY, BUFFER_SERVICES (default "twitter,linkedin").
// Prints a short report (one line per channel) for the Telegram confirmation.
import { readFileSync } from "node:fs";

const slug = process.argv[2];
const key = process.env.BUFFER_API_KEY;
const services = (process.env.BUFFER_SERVICES || "twitter,linkedin,instagram").split(",").map((s) => s.trim());
const d = JSON.parse(readFileSync(`desk/drafts/${slug}.json`, "utf8"));
const url = `https://blog.stacknothing.com/blog/${slug}`;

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
// Ask Cloudflare for the newest successful production deployment and check the article on that
// deployment's own address (the custom domain can challenge CI servers; the pages.dev alias can be cached).
async function isLive() {
  const api = `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/pages/projects/stacknothing-blog/deployments?env=production&per_page=5`;
  const j = await (await fetch(api, { headers: { authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN}` } })).json();
  const dep = (j.result || []).find((x) => x.latest_stage?.name === "deploy" && x.latest_stage?.status === "success");
  if (!dep) return "no finished deployment";
  const r = await fetch(`${dep.url}/blog/${slug}`).catch((e) => ({ ok: false, status: e.message }));
  return r.ok ? true : `${dep.url} → ${r.status}`;
}
for (let i = 0; i < 40; i++) {
  const live = await isLive().catch((e) => e.message);
  console.error(`live check ${i + 1}: ${live}`);
  if (live === true) break;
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
const textFor = (service) =>
  service === "twitter" ? `${d.x_post}\n\n${url}` : service === "instagram" ? instagramCaption() : `${d.linkedin_post}\n\n${url}`;
const image = `https://blog.stacknothing.com/images/posts/${slug}.png`;
const extraFor = (service) =>
  service === "instagram"
    ? {
        assets: [{ image: { url: image, metadata: { altText: `${d.title}: article title card` } } }],
        metadata: { instagram: { type: "post", shouldShareToFeed: true } },
      }
    : {};
const create = () => `mutation ($input: CreatePostInput!) {
  createPost(input: $input) { ... on PostActionSuccess { post { id } } ... on MutationError { message } } }`;

const report = [];
for (const c of channels) {
  const base = { channelId: c.id, text: textFor(c.service), schedulingType: "automatic", ...extraFor(c.service) };
  let res;
  try {
    res = await gql(create(), { input: { ...base, mode: "shareNow" } });
  } catch (e) {
    // Fallback if shareNow isn't accepted: schedule two minutes from now.
    res = await gql(create(), { input: { ...base, mode: "customScheduled", dueAt: new Date(Date.now() + 120000).toISOString() } });
  }
  const out = res.createPost;
  const name = `${{ twitter: "X", linkedin: "LinkedIn", instagram: "Instagram" }[c.service]} (${c.displayName || c.name})`;
  report.push(out?.message ? `⚠️ ${name}: ${out.message}` : `✓ ${name}`);
}
console.log(report.join("\n"));
