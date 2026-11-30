# Sanity setup (M3)

About 20 minutes. Sanity's free plan is enough for a site this size
(current limits: sanity.io/pricing). After this you write and publish how-tos at **fossnoobs.sanity.studio**, and every publish
updates fossnoobs.com within a few minutes.

How it fits together: the Studio stores posts in Sanity. Before each site build, `web/scripts/sync-sanity.mjs` writes
every *published* post to `web/content/posts/` as Markdown, so the site itself doesn't change. A Sanity webhook starts
the deploy when you publish.

## 1. Create the project
1. Sign up at **sanity.io** (GitHub or Google login is fine).
2. Go to **sanity.io/manage** → **Create new project** → name it `fossnoobs`. Keep the dataset name `production` and its
   visibility **Public** (the site reads published posts without a token; drafts are never public).
3. Copy the **Project ID** (8 characters, on the project's overview page).

## 2. Tell GitHub about it
Repo → **Settings → Secrets and variables → Actions → Variables** → **New repository variable**:

| Name | Value |
| --- | --- |
| `SANITY_PROJECT_ID` | the project ID |

## 3. Put the Studio online
On your Mac, in the repo:
```bash
cd studio
cp .env.example .env          # then put your project ID in SANITY_STUDIO_PROJECT_ID
npm install
npx sanity login              # opens the browser
npm run deploy                # publishes https://fossnoobs.sanity.studio
```
If `fossnoobs` is taken as a studio name, it asks for another one.

To redeploy the Studio automatically when its code changes: sanity.io/manage → **API → Tokens → Add API token**,
permission **Deploy Studio**, and save it as the GitHub secret `SANITY_DEPLOY_TOKEN`.

## 4. Import the existing posts
sanity.io/manage → **API → Tokens → Add API token** → name `import`, permission **Editor**. Then:
```bash
cd studio
SANITY_WRITE_TOKEN=<the token> npm run import-posts
```
It uploads all 10 posts and their thumbnails. Running it again updates them instead of duplicating.
Delete the token afterwards (it can edit everything).

From now on, edit those posts in the Studio. The repo copies get replaced by the Studio versions on the next build.

## 5. Publish → deploy (webhook)
1. GitHub: **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
   Repository access: **Only select repositories → fossnoobs**. Permissions: **Contents: Read and write**. Copy it.
2. sanity.io/manage → **API → Webhooks → Create webhook**:

| Field | Value |
| --- | --- |
| Name | `deploy fossnoobs.com` |
| URL | `https://api.github.com/repos/nazrulislambhat/fossnoobs/dispatches` |
| Dataset | `production` |
| Trigger on | Create, Update, Delete |
| Filter | `_type == "post"` |
| Projection | `{"event_type": "content-published"}` |
| HTTP method | POST |
| HTTP headers | `Authorization`: `Bearer <the GitHub token>` and `Accept`: `application/vnd.github+json` |
| Drafts | off (only published changes deploy) |

3. Publish any small change in the Studio and watch **Actions → Deploy site** start.

## Writing a how-to in the Studio
- Paste terminal output exactly, in ` ```text ` blocks; commands go in ` ```bash ` blocks.
- Fill in **Tested on** only if you ran every command; it shows the green badge.
- Make the thumbnail with `python3 brand/tools/post_assets.py og --title "..." --meta "tested on Ubuntu 24.04" --meta "6 min read" --out thumb.webp` and upload it.
- **Publish** is what goes live. Saving a draft changes nothing on the site.
