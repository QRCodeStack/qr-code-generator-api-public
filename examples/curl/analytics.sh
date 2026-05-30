#!/usr/bin/env bash
# GET /api/v1/qr-codes/{id}/analytics — aggregated scan stats.
# Optional query params: from (ISO date, default 30d ago), to (default today).
# by_country and by_city are populated only on the Advanced plan.
# Requires: export QRCS_API_KEY=qrs_...
# Pass the QR id as the first argument.

set -euo pipefail
: "${QRCS_API_KEY:?Set QRCS_API_KEY environment variable first}"
QR_ID="${1:?Usage: $0 <qr_id>}"

curl --fail-with-body -sS \
  "https://qrcodestack.com/api/v1/qr-codes/$QR_ID/analytics?from=2026-04-01&to=2026-05-31" \
  -H "Authorization: Bearer $QRCS_API_KEY"
