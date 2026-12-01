#!/usr/bin/env bash
# Builds the site and deploys it as a Cloudflare Pages preview for the given branch.
# Usage: desk/preview.sh <branch> [slug]   -> prints the preview URL on the last line
set -euo pipefail
branch="$1"
cd web
node scripts/check-design.mjs --social "${2:-}"
npm run build >/dev/null
node scripts/check-links.mjs
out=$(npx -y wrangler@4 pages deploy out --project-name=stacknothing-blog --branch="$branch" --commit-dirty=true 2>&1)
echo "$out" | tail -3 >&2
echo "$out" | grep -oE 'https://[a-z0-9-]+\.stacknothing-blog\.pages\.dev' | head -1
