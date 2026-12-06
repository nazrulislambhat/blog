#!/usr/bin/env bash
# Builds the site and uploads it as a preview version of the blog Worker (not live).
# Usage: desk/preview.sh <alias> [slug]   -> prints the preview URL on the last line,
#   e.g. https://draft-12-stacknothing-blog-site.nazrulislam.workers.dev
set -euo pipefail
alias=$(echo "$1" | tr 'A-Z' 'a-z' | tr -c 'a-z0-9-\n' '-' | cut -c1-30)
cd web
node scripts/check-design.mjs --social "${2:-}"
npm run build >/dev/null
node scripts/check-links.mjs
out=$(npx -y wrangler@4 versions upload --preview-alias "$alias" --message "preview $alias" 2>&1)
echo "$out" | tail -4 >&2
url=$(echo "$out" | grep -oE "https://$alias-stacknothing-blog-site\.[a-z0-9-]+\.workers\.dev" | head -1)
[ -n "$url" ] || url=$(echo "$out" | grep -oE 'https://[a-z0-9-]+-stacknothing-blog-site\.[a-z0-9-]+\.workers\.dev' | head -1)
[ -n "$url" ] || { echo "::error::No preview URL in wrangler output" >&2; exit 1; }
echo "$url"
