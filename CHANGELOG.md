# Changelog

All notable changes to the QRCodeStack API and this examples repository will be documented here. The API itself follows semver under `/api/v1`; breaking changes ship under `/api/v2`.

## [1.0.0] — 2026-05-11

Initial public release of the QRCodeStack REST API.

### Added

- **OpenAPI 3.0 specification** at [`openapi.yaml`](./openapi.yaml) (also served at https://qrcodestack.com/openapi.yaml)
- **Interactive documentation** at https://qrcodestack.com/api-docs (powered by Scalar)
- **9 endpoints** under `/api/v1/`:
  - `GET /me` — account info, plan, usage counters
  - `POST /qr-codes` — create a dynamic QR
  - `GET /qr-codes` — list (paginated, cursor-based)
  - `GET /qr-codes/{id}` — fetch one
  - `PATCH /qr-codes/{id}` — update destination or design
  - `DELETE /qr-codes/{id}` — soft delete
  - `GET /qr-codes/{id}/image` — server-rendered PNG (1h cache)
  - `GET /qr-codes/{id}/analytics` — aggregated scan stats
  - `GET /qr-codes/{id}/scans` — individual scan event log
  - `POST /qr-codes/bulk` — up to 500 QRs per call (Advanced plan only)
- **Bearer-token authentication** (`Authorization: Bearer qrs_...`)
- **Plan-tiered rate limiting**: Pro 60/min + 5,000/month; Advanced 600/min + 100,000/month
- **Code examples** in curl, Node.js, and Python for every common scenario
