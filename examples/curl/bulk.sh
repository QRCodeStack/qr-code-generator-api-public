#!/usr/bin/env bash
# POST /api/v1/qr-codes/bulk — create up to 500 dynamic QRs in one request.
# ADVANCED PLAN ONLY (Pro returns 403 ADVANCED_REQUIRED).
# Each item is processed independently; a bad item doesn't fail the batch.
# The response lists status per index.
# Requires: export QRCS_API_KEY=qrs_...

set -euo pipefail
: "${QRCS_API_KEY:?Set QRCS_API_KEY environment variable first}"

curl --fail-with-body -sS \
  -X POST https://qrcodestack.com/api/v1/qr-codes/bulk \
  -H "Authorization: Bearer $QRCS_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      { "name": "Store 001", "type": "url", "destination_url": "https://example.com/stores/001" },
      { "name": "Store 002", "type": "url", "destination_url": "https://example.com/stores/002" },
      { "name": "Store 003", "type": "url", "destination_url": "https://example.com/stores/003" }
    ]
  }'
