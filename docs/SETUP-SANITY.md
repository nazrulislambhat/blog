# Sanity setup (M3)

About 15 minutes, all in the browser. Sanity's free plan is enough for a site this size (current limits:
sanity.io/pricing). Afterwards you write and publish how-tos at **fossnoobs.sanity.studio**, and every publish updates
fossnoobs.com within a few minutes.

How it fits together: the Studio stores posts in Sanity. Before each site build, `web/scripts/sync-sanity.mjs` writes
every *published* post to `web/content/posts/` as Markdown, so the site itself doesn't change. A Sanity webhook starts
the deploy when you publish. GitHub Actions deploys the Studio and imports the existing posts, so you don't need a
terminal.

Tokens go **only** into GitHub secrets or Sanity's own forms. Never paste one into a chat, an issue or a commit.

## 1. Create the project
1. Sign up at **sanity.io** (GitHub or Google login is fine).
2. **sanity.io/manage → Create new project** → name it `fossnoobs`. Dataset `production`, visibility **Public**
   (the site reads published posts without a token; drafts are never public).
3. Copy the **Project ID** (8 characters, on the project's overview page). It isn't secret.

## 2. Create two tokens in Sanity
sanity.io/manage → your project → **API → Tokens → Add API token**:

| Token name | Permission | GitHub secret name |
| --- | --- | --- |
| `github-studio-deploy` | **Deploy Studio** | `SANITY_DEPLOY_TOKEN` |
| `github-import` | **Editor** | `SANITY_WRITE_TOKEN` (delete after step 4) |

Copy each token straight into GitHub (next step); Sanity only shows it once.

## 3. Add them to GitHub
github.com/nazrulislambhat/fossnoobs → **Settings → Secrets and variables → Actions**:
- **Variables** tab → **New repository variable** → `SANITY_PROJECT_ID` = the project ID.
- **Secrets** tab → **New repository secret** → `SANITY_DEPLOY_TOKEN`, then `SANITY_WRITE_TOKEN`.

## 4. Deploy the Studio and import the posts
Repo → **Actions → Deploy Sanity Studio → Run workflow** → tick **Also import the repo's posts** → **Run workflow**.

It publishes the Studio at **https://fossnoobs.sanity.studio** and uploads all 10 posts with their thumbnails (running
it again updates them instead of duplicating). If the run fails with "hostname taken", change `studioHost` in
`studio/sanity.cli.ts` and run it again.

Then delete the `github-import` token in Sanity and the `SANITY_WRITE_TOKEN` secret in GitHub. It can edit everything
and isn't needed again. Later Studio code changes redeploy on their own.

## 5. Publish → deploy (webhook)
1. GitHub → your avatar → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new
   token**. Name `sanity-webhook`, expiry 1 year, **Only select repositories → fossnoobs**, permission
   **Contents: Read and write**. Copy it.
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

3. Open the Studio, change a word in any post, **Publish**, and watch **Actions → Deploy site** start.
   Put a reminder in your calendar to renew the GitHub token before it expires.

## Writing a how-to in the Studio
- Paste terminal output exactly, in ` ```text ` blocks; commands go in ` ```bash ` blocks.
- Fill in **Tested on** only if you ran every command; it shows the green badge.
- Make the thumbnail with `python3 brand/tools/post_assets.py og --title "..." --meta "tested on Ubuntu 24.04" --meta "6 min read" --out thumb.webp` and upload it.
- **Publish** is what goes live. Saving a draft changes nothing on the site.
