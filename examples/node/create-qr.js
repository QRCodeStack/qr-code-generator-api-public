// POST /api/v1/qr-codes — create a dynamic QR code.
// Run: node create-qr.js

import { call } from './_client.js';

const result = await call('/qr-codes', {
  method: 'POST',
  body: JSON.stringify({
    name: 'Spring 2026 promo',
    type: 'url',
    destination_url: 'https://shop.example.com/spring',
    render_customizations: {
      dot_color: '#0F172A',
      dot_shape: 'rounded',
      background_color: '#FFFFFF',
      logo_url: 'https://shop.example.com/logo.png',
      frame: 'scan-me-bottom',
    },
  }),
});

console.log('Created:', result.data.id);
console.log('Scan URL (encode this in the printed QR):', result.data.scan_url);
console.log('Image URL:', result.data.image_url);
