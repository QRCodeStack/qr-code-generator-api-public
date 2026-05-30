"""GET /api/v1/qr-codes/{id}/analytics — aggregated scan stats.

by_country / by_city populated only on the Advanced plan.

Run:  python analytics.py <qr_id>
"""
import sys
from _client import call

if len(sys.argv) < 2:
    sys.stderr.write("Usage: python analytics.py <qr_id>\n")
    sys.exit(1)

qr_id = sys.argv[1]

result = call(f"/qr-codes/{qr_id}/analytics")
a = result["data"]

print(f"Period: {a['period']['from']} → {a['period']['to']}")
print(f"Total scans: {a['total_scans']}")
print(f"Unique scans: {a['unique_scans']}")

print("\nTop devices:")
for d in a["by_device"][:5]:
    print(f"  {d['device']:<12} {d['scans']}")

if a["by_country"]:
    print("\nTop countries (Advanced plan):")
    for c in a["by_country"][:5]:
        print(f"  {c['country_code']} {c['country_name']:<20} {c['scans']}")
else:
    print("\nUpgrade to Advanced to see country/city breakdown.")
