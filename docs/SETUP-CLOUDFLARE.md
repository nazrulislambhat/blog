# Cloudflare setup (M0 → M1 go-live)

About 20 minutes, all free. After this, every push to `main` deploys the site automatically.

## 1. Put fossnoobs.com on Cloudflare
1. Sign up at dash.cloudflare.com (Free plan).
2. **Add a domain** → `fossnoobs.com` → Free plan. Let it import any existing DNS records, and delete the old WordPress host's A records.
3. Cloudflare shows two nameservers. At your registrar, replace the current nameservers with those two.
4. Wait for the "Active" email (usually under an hour, can take up to 24h).

## 2. Create the API token for GitHub
1. Profile icon → **My Profile** → **API Tokens** → **Create Token** → **Create Custom Token**.
2. Name: `fossnoobs-github-deploy`.
3. Permissions: **Account** · **Cloudflare Pages** · **Edit**. Nothing else.
4. Account resources: your account. Create, then copy the token (it's shown once).
5. Copy your **Account ID** from the right sidebar of any zone overview page (or Workers & Pages → Overview).

## 3. Add the two GitHub secrets
github.com/nazrulislambhat/fossnoobs → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**:

| Name | Value |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | the token from step 2 |
| `CLOUDFLARE_ACCOUNT_ID` | the account ID |

## 4. First deploy
**Actions** → **Deploy site** → **Run workflow**. The first run creates the `fossnoobs` Pages project and deploys to `fossnoobs.pages.dev`.

## 5. Connect the domain
Workers & Pages → `fossnoobs` → **Custom domains** → add `fossnoobs.com`, then add `www.fossnoobs.com`.
Then Rules → **Redirect Rules** → template "Redirect from WWW to root" so there's one canonical URL.

## 6. Search Console (M1 step 6)
1. search.google.com/search-console → **Add property** → **Domain** → `fossnoobs.com`.
2. It gives a TXT record: add it in Cloudflare DNS (or let Search Console add it via the Cloudflare sign-in).
3. Sitemaps → submit `https://fossnoobs.com/sitemap.xml`.

## 7. Email (optional now, needed by M2)
Email → **Email Routing** → enable → route `hello@` and `partners@` to your Gmail.
