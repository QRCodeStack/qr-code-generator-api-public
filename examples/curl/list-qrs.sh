#!/usr/bin/env bash
# GET /api/v1/qr-codes — paginated list of all QR codes owned by the account.
# Optional query params: limit (1-100, default 25), cursor, type, search.
# Page through results using pagination.next_cursor.
# Requires: export QRCS_API_KEY=qrs_...

set -euo pipefail
: "${QRCS_API_KEY:?Set QRCS_API_KEY environment variable first}"

# First page
echo "=== page 1 ==="
RESP=$(curl --fail-with-body -sS \
  "https://qrcodestack.com/api/v1/qr-codes?limit=10" \
  -H "Authorization: Bearer $QRCS_API_KEY")
echo "$RESP" | jq

# Follow the cursor if there's a next page
CURSOR=$(echo "$RESP" | jq -r '.pagination.next_cursor // empty')
if [ -n "$CURSOR" ]; then
  echo "=== page 2 ==="
  curl --fail-with-body -sS \
    "https://qrcodestack.com/api/v1/qr-codes?limit=10&cursor=$CURSOR" \
    -H "Authorization: Bearer $QRCS_API_KEY" | jq
fi
