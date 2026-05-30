#!/usr/bin/env bash
# GET /api/v1/me — returns account info, plan, and usage counters.
# Requires: export QRCS_API_KEY=qrs_...

set -euo pipefail
: "${QRCS_API_KEY:?Set QRCS_API_KEY environment variable first}"

curl --fail-with-body -sS \
  https://qrcodestack.com/api/v1/me \
  -H "Authorization: Bearer $QRCS_API_KEY"
