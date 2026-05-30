// POST /api/v1/qr-codes/bulk — create up to 500 dynamic QRs in one request.
// ADVANCED PLAN ONLY (Pro returns 403 ADVANCED_REQUIRED).
// Run: node bulk.js

import { call } from './_client.js';

// Build 50 store-specific QRs from a list
const stores = Array.from({ length: 50 }, (_, i) => ({
  id: String(i + 1).padStart(3, '0'),
  url: `https://example.com/stores/${String(i + 1).padStart(3, '0')}`,
}));

const result = await call('/qr-codes/bulk', {
  method: 'POST',
  body: JSON.stringify({
    items: stores.map((s) => ({
      name: `Store ${s.id}`,
      type: 'url',
      destination_url: s.url,
    })),
  }),
});

console.log(`Created: ${result.created_count}`);
console.log(`Failed:  ${result.failed_count}`);

if (result.failed_count > 0) {
  console.log('\nFailures:');
  for (const r of result.results) {
    if (r.status === 'failed') console.log(`  [${r.index}] ${r.error}`);
  }
}
