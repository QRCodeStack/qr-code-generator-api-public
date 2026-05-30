"""PATCH /api/v1/qr-codes/{id} — change destination URL without reprinting.

Run:  python update-qr.py <qr_id>
"""
import sys
from _client import call

if len(sys.argv) < 2:
    sys.stderr.write("Usage: python update-qr.py <qr_id>\n")
    sys.exit(1)

qr_id = sys.argv[1]

updated = call(f"/qr-codes/{qr_id}", method="PATCH", json_body={
    "destination_url": "https://shop.example.com/summer",
    "name": "Renamed: Summer promo",
})

print("Updated. New destination:", updated["data"]["destination_url"])
print("Note: scan_url stays the same — printed QRs keep working:", updated["data"]["scan_url"])
