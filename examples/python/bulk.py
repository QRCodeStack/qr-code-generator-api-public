"""POST /api/v1/qr-codes/bulk — create up to 500 dynamic QRs in one request.

ADVANCED PLAN ONLY (Pro returns 403 ADVANCED_REQUIRED).

Run:  python bulk.py
"""
from _client import call

# Build 50 store-specific QRs
items = [
    {
        "name": f"Store {str(i + 1).zfill(3)}",
        "type": "url",
        "destination_url": f"https://example.com/stores/{str(i + 1).zfill(3)}",
    }
    for i in range(50)
]

result = call("/qr-codes/bulk", method="POST", json_body={"items": items})

print(f"Created: {result['created_count']}")
print(f"Failed:  {result['failed_count']}")

if result["failed_count"] > 0:
    print("\nFailures:")
    for r in result["results"]:
        if r["status"] == "failed":
            print(f"  [{r['index']}] {r['error']}")
