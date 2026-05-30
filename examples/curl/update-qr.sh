#!/usr/bin/env bash
# PATCH /api/v1/qr-codes/{id} — change a dynamic QR's destination URL or
# design without reprinting. The scan_url (and the printed image) stay the
# same; only the redirect target changes.
# Requires: export QRCS_API_KEY=qrs_...
# Pass the QR id as the first argument.

set -euo pipefail
: "${QRCS_API_KEY:?Set QRCS_API_KEY environment variable first}"
QR_ID="${1:?Usage: $0 <qr_id>}"

curl --fail-with-body -sS \
  -X PATCH "https://qrcodestack.com/api/v1/qr-codes/$QR_ID" \
  -H "Authorization: Bearer $QRCS_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "destination_url": "https://shop.example.com/summer",
    "name": "Renamed: Summer promo"
  }'
