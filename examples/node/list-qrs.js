// GET /api/v1/qr-codes — paginated list, with cursor-based pagination.
// Iterates through every page and prints id + name + total_scans.
// Run: node list-qrs.js

import { call } from './_client.js';

let cursor = null;
let pageNum = 0;

do {
  pageNum++;
  const qs = new URLSearchParams({ limit: '25' });
  if (cursor) qs.set('cursor', cursor);

  const page = await call(`/qr-codes?${qs}`);
  console.log(`\n=== page ${pageNum} (${page.data.length} items) ===`);
  for (const qr of page.data) {
    console.log(`${qr.id}  ${qr.total_scans.toString().padStart(5)} scans  ${qr.name || '(no name)'}`);
  }
  cursor = page.pagination.next_cursor;
} while (cursor);

console.log(`\nReached end after ${pageNum} page(s).`);
