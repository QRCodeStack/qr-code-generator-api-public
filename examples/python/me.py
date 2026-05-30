"""GET /api/v1/me — account info, plan, and usage counters.

Run:  python me.py
"""
import json
from _client import call

me = call("/me")
print(json.dumps(me, indent=2))
print(f"\nPlan: {me['data']['plan']}")
usage = me["data"]["usage"]
print(f"API calls this month: {usage['api_calls_this_month']} / {usage['api_calls_monthly_limit']}")
