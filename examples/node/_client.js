// Tiny shared client. Uses Node 18+ built-in fetch — no dependencies.
// Reads the API key from QRCS_API_KEY. Exports a `call(path, options)`
// helper that returns parsed JSON or throws on non-2xx.

const BASE = process.env.QRCS_BASE_URL || 'https://qrcodestack.com/api/v1';
const KEY = process.env.QRCS_API_KEY;

if (!KEY) {
  console.error('Set QRCS_API_KEY environment variable first.');
  process.exit(1);
}

export async function call(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${KEY}`,
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  // 204 No Content (e.g. DELETE) — no body to parse
  if (res.status === 204) return null;

  const body = await res.json();
  if (!res.ok) {
    const msg = body?.error || `HTTP ${res.status}`;
    const err = new Error(`${msg} (${body?.code || 'UNKNOWN'})`);
    err.status = res.status;
    err.body = body;
    throw err;
  }
  return body;
}
