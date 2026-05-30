"""POST /api/v1/qr-codes — create a dynamic QR code.

Run:  python create-qr.py
"""
from _client import call

result = call("/qr-codes", method="POST", json_body={
    "name": "Spring 2026 promo",
    "type": "url",
    "destination_url": "https://shop.example.com/spring",
    "render_customizations": {
        "dot_color": "#0F172A",
        "dot_shape": "rounded",
        "background_color": "#FFFFFF",
        "logo_url": "https://shop.example.com/logo.png",
        "frame": "scan-me-bottom",
    },
})

print("Created:", result["data"]["id"])
print("Scan URL (encode this in the printed QR):", result["data"]["scan_url"])
print("Image URL:", result["data"]["image_url"])
