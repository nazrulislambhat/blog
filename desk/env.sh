#!/usr/bin/env bash
# Finds the Worker URL (from the account's workers.dev subdomain) and exports DESK_URL.
set -euo pipefail
sub=$(curl -s -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  "https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/workers/subdomain" | jq -r '.result.subdomain // empty')
[ -n "$sub" ] || { echo "::error::No workers.dev subdomain; run the Deploy bot workflow first"; exit 1; }
echo "DESK_URL=https://stacknothing-desk.$sub.workers.dev" >> "$GITHUB_ENV"
