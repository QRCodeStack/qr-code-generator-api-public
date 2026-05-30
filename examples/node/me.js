// GET /api/v1/me — account info, plan, and usage counters.
// Run: node me.js

import { call } from './_client.js';

const me = await call('/me');
console.log(JSON.stringify(me, null, 2));
console.log(`\nPlan: ${me.data.plan}`);
console.log(`API calls this month: ${me.data.usage.api_calls_this_month} / ${me.data.usage.api_calls_monthly_limit}`);
