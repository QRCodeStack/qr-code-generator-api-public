#!/usr/bin/env bash
# POST /api/v1/qr-codes — create a dynamic QR code.
# Returns the QR id, scan_url (encode this in the printed code), and image_url.
# Requires: export QRCS_API_KEY=qrs_...

set -euo pipefail
: "${QRCS_API_KEY:?Set QRCS_API_KEY environment variable first}"

curl --fail-with-body -sS \
  -X POST https://qrcodestack.com/api/v1/qr-codes \
  -H "Authorization: Bearer $QRCS_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Spring 2026 promo",
    "type": "url",
    "destination_url": "https://shop.example.com/spring",
    "render_customizations": {
      "dot_color": "#0F172A",
      "dot_shape": "rounded",
      "background_color": "#FFFFFF",
      "logo_url": "https://shop.example.com/logo.png",
      "frame": "scan-me-bottom"
    }
  }'
