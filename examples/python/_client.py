"""Tiny shared client. Uses `requests`. Reads the API key from QRCS_API_KEY.

Install:  pip install requests
"""
import os
import sys
import requests

BASE = os.environ.get("QRCS_BASE_URL", "https://qrcodestack.com/api/v1")
KEY = os.environ.get("QRCS_API_KEY")

if not KEY:
    sys.stderr.write("Set QRCS_API_KEY environment variable first.\n")
    sys.exit(1)

SESSION = requests.Session()
SESSION.headers.update({
    "Authorization": f"Bearer {KEY}",
    "Content-Type": "application/json",
})


def call(path, method="GET", json_body=None, params=None):
    """Make an API call. Returns parsed JSON, or None for 204 responses.

    Raises requests.HTTPError on non-2xx, with the response body attached.
    """
    res = SESSION.request(method, f"{BASE}{path}", json=json_body, params=params)

    if res.status_code == 204:
        return None

    body = res.json()
    if not res.ok:
        msg = body.get("error", f"HTTP {res.status_code}")
        code = body.get("code", "UNKNOWN")
        err = requests.HTTPError(f"{msg} ({code})", response=res)
        err.body = body
        raise err
    return body
