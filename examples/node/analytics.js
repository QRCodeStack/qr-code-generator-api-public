// GET /api/v1/qr-codes/{id}/analytics — aggregated scan stats.
// by_country / by_city populated only on the Advanced plan.
// Run: node analytics.js <qr_id>

import { call } from './_client.js';

const qrId = process.argv[2];
if (!qrId) {
  console.error('Usage: node analytics.js <qr_id>');
  process.exit(1);
}

const result = await call(`/qr-codes/${qrId}/analytics`);
const a = result.data;

console.log(`Period: ${a.period.from} → ${a.period.to}`);
console.log(`Total scans: ${a.total_scans}`);
console.log(`Unique scans: ${a.unique_scans}`);

console.log('\nTop devices:');
for (const d of a.by_device.slice(0, 5)) {
  console.log(`  ${d.device.padEnd(12)} ${d.scans}`);
}

if (a.by_country.length > 0) {
  console.log('\nTop countries (Advanced plan):');
  for (const c of a.by_country.slice(0, 5)) {
    console.log(`  ${c.country_code} ${c.country_name.padEnd(20)} ${c.scans}`);
  }
} else {
  console.log('\nUpgrade to Advanced to see country/city breakdown.');
}
