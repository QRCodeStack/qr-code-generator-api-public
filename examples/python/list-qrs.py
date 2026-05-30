"""GET /api/v1/qr-codes — paginated list with cursor-based pagination.

Iterates through every page and prints id + name + total_scans.

Run:  python list-qrs.py
"""
from _client import call

cursor = None
page_num = 0

while True:
    page_num += 1
    params = {"limit": 25}
    if cursor:
        params["cursor"] = cursor

    page = call("/qr-codes", params=params)
    print(f"\n=== page {page_num} ({len(page['data'])} items) ===")
    for qr in page["data"]:
        scans = str(qr["total_scans"]).rjust(5)
        name = qr.get("name") or "(no name)"
        print(f"{qr['id']}  {scans} scans  {name}")

    cursor = page["pagination"].get("next_cursor")
    if not cursor:
        break

print(f"\nReached end after {page_num} page(s).")
