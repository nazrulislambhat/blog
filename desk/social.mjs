// Posts an approved article's social posts through Buffer, after the article is live.
// Usage: node desk/social.mjs <slug>
// Env: BUFFER_API_KEY, BUFFER_SERVICES (default "twitter,linkedin").
// Prints a short report (one line per channel) for the Telegram confirmation.
import { readFileSync } from "node:fs";

const slug = process.argv[2];
const key = process.env.BUFFER_API_KEY;
const services = (process.env.BUFFER_SERVICES || "twitter,linkedin,instagram").split(",").map((s) => s.trim());
const d = JSON.parse(readFileSync(`desk/drafts/${slug}.json`, "utf8"));
const url = `https://stacknothing.com/blog/${slug}`;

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
  return [...lines, "", "Full article: stacknothing.com/blog (link in bio)", ...(tags ? ["", tags] : [])].join("\n");
}
const textFor = (service) =>
  service === "twitter" ? `${d.x_post}\n\n${url}` : service === "instagram" ? instagramCaption() : `${d.linkedin_post}\n\n${url}`;
// Image for Instagram: served from this deployment's own pages.dev address, because the custom
// domain's bot protection can block Buffer's image fetcher.
async function imageUrl() {
  const api = `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/pages/projects/stacknothing-blog/deployments?env=production&per_page=25`;
  const j = await (await fetch(api, { headers: { authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN}` } })).json();
  const dep = (j.result || []).find((x) => x.deployment_trigger?.metadata?.commit_hash === process.env.MERGE_SHA)
    || (j.result || []).sort((a, b) => b.created_on.localeCompare(a.created_on))[0];
  const u = `${dep.url}/blog/images/posts/${slug}.png`;
  const r = await fetch(u, { method: "HEAD" });
  if (!r.ok) throw new Error(`image not reachable (${r.status}) at ${u}`);
  return u;
}
const image = services.includes("instagram") ? await imageUrl().catch((e) => (console.error(e.message), null)) : null;
const extraFor = (service) =>
  service === "instagram" && image
    ? {
        assets: [{ image: { url: image, metadata: { altText: `${d.title}: article title card` } } }],
        metadata: { instagram: { type: "post", shouldShareToFeed: true } },
      }
    : {};
const create = () => `mutation ($input: CreatePostInput!) {
  createPost(input: $input) { ... on PostActionSuccess { post { id } } ... on MutationError { message } } }`;

const report = [];
for (const c of channels) {
  if (c.service === "instagram" && !image) { report.push(`⚠️ Instagram (${c.displayName || c.name}): skipped, image not reachable`); continue; }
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
