// PATCH /api/v1/qr-codes/{id} — change destination URL without reprinting.
// Run: node update-qr.js <qr_id>

import { call } from './_client.js';

const qrId = process.argv[2];
if (!qrId) {
  console.error('Usage: node update-qr.js <qr_id>');
  process.exit(1);
}

const updated = await call(`/qr-codes/${qrId}`, {
  method: 'PATCH',
  body: JSON.stringify({
    destination_url: 'https://shop.example.com/summer',
    name: 'Renamed: Summer promo',
  }),
});

console.log('Updated. New destination:', updated.data.destination_url);
console.log('Note: scan_url stays the same — printed QRs keep working:', updated.data.scan_url);
