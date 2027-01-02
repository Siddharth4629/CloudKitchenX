# CloudKitchenX — Multi-Tenant Cloud Kitchen Platform

[![CI](https://github.com/Siddharth4629/CloudKitchenX/actions/workflows/ci.yml/badge.svg)](https://github.com/Siddharth4629/CloudKitchenX/actions/workflows/ci.yml)

A secure, multi-tenant cloud kitchen REST API and staff/customer dashboard serving a **12-outlet cloud-kitchen network** on a shared MongoDB database where branches can **never** view, modify, or reference each other's data. Built with JWT role-based access control (RBAC), rate limiting, customer order approval, mobile/tablet-first kitchen UX, food menu photos with automatic placeholders, OpenAPI 3.0 documentation, and **English (`en`), Hindi (`hi`), and Gujarati (`gu`) localization from day one**.

## Live Local URLs (when running `npm run dev`)
- **Landing Page:** http://localhost:4000/
- **Kitchen & Customer Dashboard:** http://localhost:4000/ui/
- **Interactive Swagger / OpenAPI UI:** http://localhost:4000/docs/
- **OpenAPI Spec (JSON / YAML):** http://localhost:4000/openapi.json | http://localhost:4000/openapi.yaml
- **Postman Collection v2.1:** `postman/CloudKitchenX.postman_collection.json`
- **Project Report:** [docs/PROJECT_REPORT.md](docs/PROJECT_REPORT.md)
- **Health Check (DB + i18n):** http://localhost:4000/api/v1/health?checkDb=true&lang=en

## Tech Stack
- **Runtime & Framework:** Node.js 22, TypeScript, Express
- **Database & ODM:** MongoDB 8.0, Mongoose, custom versioned migration runner (`_migrations` collection, strict `$jsonSchema` validators, tenant-first compound indexes)
- **Authentication & Security:** JWT (`access` + `refresh` tokens with `tokenType` enforcement), `bcryptjs`, Helmet CSP, `express-rate-limit` (configurable per endpoint + `TRUST_PROXY`), strict production secret validation, XSS-safe DOM rendering (zero `innerHTML`)
- **Frontend:** Plain HTML, CSS, and vanilla JavaScript in `public/`, mobile & tablet first (`>= 44px` touch targets), Light & Dark themes
- **Validation & Docs:** Zod, OpenAPI 3.0.3 (`swagger-ui-express`, exported `openapi.yaml`)
- **Testing & CI:** Vitest + Supertest (**11 test files, 70 automated tests**) + GitHub Actions workflow (`.github/workflows/ci.yml`)

## Security Highlights
- **No Public Staff Self-Registration:** `POST /api/v1/auth/register` is removed (`404`). Only an authenticated `OUTLET_ADMIN` can add staff, strictly to their own outlet via `POST /api/v1/staff`.
- **Separate Flag-Gated Outlet Registration:** `POST /api/v1/auth/register-branch` is disabled by default (`403 BRANCH_REGISTRATION_DISABLED`). Enable only when needed with `ALLOW_PUBLIC_BRANCH_REGISTRATION=true`.
- **Staff Login Protection & Email Collision Safety:**
  - `POST /api/v1/auth/customer-signup` rejects any email used by staff at any outlet (`409 EMAIL_RESERVED_FOR_STAFF`).
  - `POST /api/v1/staff` and `POST /api/v1/auth/register-branch` report conflicts (`409 CUSTOMER_EMAIL_CONFLICT`) when a customer already uses the email, without deleting any accounts. Run `npm run db:check-conflicts` anytime for a non-destructive audit of existing records.
  - `POST /api/v1/auth/login` verifies passwords **before** ever revealing `400 OUTLET_REQUIRED` on multi-outlet emails (wrong passwords always return `401 INVALID_CREDENTIALS`).
- **Rate Limiting & Reverse Proxy Support:** Env-configurable rate limiters (`express-rate-limit`) guard `login` (IP + email plus IP safety cap), `customer-signup`, `refresh`, `register-branch`, `switch-outlet`, and `POST /orders` (per user, with tight customer caps and high staff headroom so busy counter staff aren't throttled). Returns localized HTTP `429 RATE_LIMIT_EXCEEDED` in `en`, `hi`, and `gu`. Configure `TRUST_PROXY` (`1` behind a host proxy, `false` locally).
- **Customer Order Approval Workflow:** Orders placed by `CUSTOMER` accounts start as `PENDING_APPROVAL`, stay off the Kitchen Board, and can only be approved or rejected via `PATCH /api/v1/orders/:id/approval` by a `CASHIER` or `OUTLET_ADMIN` of that outlet. The normal `PATCH /api/v1/orders/:id/status` endpoint refuses unapproved orders (`400 ORDER_AWAITING_APPROVAL`). Each customer is also capped across all outlets by `MAX_UNAPPROVED_CUSTOMER_ORDERS` (default `3`).
- **Production JWT Secret & Demo Lockout:** In `NODE_ENV=production`, startup is refused on missing, short (`< 32` chars), identical, or placeholder JWT secrets, and `DEMO_MODE` is always forced `false`.
- **XSS-Safe UI & Image URLs:** Zero `innerHTML` across `public/app.js` and `public/landing.js`; `MenuItem.imageUrl` only allows `/ui/images/<file>` or `http(s)://`.

## Multi-Tenant Isolation Architecture
Every tenant-scoped collection (`users`, `menu_categories`, `menu_items`, `orders`, `inventory_items`) enforces isolation across four layers:
1. **Schema & Index Layer:** Mandatory, `immutable: true` `outletId` validated by Mongoose and MongoDB `$jsonSchema`, with tenant-first compound indexes.
2. **Auth & Guard Layer (`src/middleware/auth.ts`):** `outletId` is extracted solely from the signed JWT claim — mismatched `outletId` in headers, query params, or request body returns `403 TENANT_MISMATCH`.
3. **Repository Layer (`src/db/tenantScope.ts`):** `TenantRepository<T>` unconditionally binds `{ outletId }` onto every read, count, create, update, and delete query.
4. **Non-Leakage Layer:** Cross-tenant lookups or foreign references always return `404 NOT_FOUND`.

## Role-Based Access Control (RBAC) & Role Home Screens
| Role | Default Home Screen | Key Permissions |
|---|---|---|
| `OUTLET_ADMIN` | **Overview** (KPIs, pending customer approvals, active orders, low stock) | Full branch access: team (`/staff`), menu, orders, approve/reject customer orders, kitchen board, stock |
| `KITCHEN_MANAGER` | **Overview** | Menu management, kitchen board status transitions, stock management |
| `KITCHEN_STAFF` | **Kitchen Board** (4-column board + big buttons + new-order chime) | View menu & stock, move approved/counter orders (`New → Confirmed → Cooking → Ready → Handed Over`) |
| `CASHIER` | **New Order** (counter form + **Customer Orders Waiting Approval** queue) | Browse menu, create counter orders, approve/reject customer orders, view kitchen board |
| `CUSTOMER` | **Restaurants** (Swiggy/Zomato-style 12-outlet browser with city filters) | Sign up with name/email/password, switch restaurants (`POST /auth/switch-outlet`), browse menus read-only, place direct orders, track Waiting/Accepted/Rejected status on **own orders only** |

## Environment Variables
Copy `.env.example` to `.env` and configure:

| Variable | Default | Description |
|---|---|---|
| `NODE_ENV` | `development` | `development`, `test`, or `production` |
| `PORT` | `4000` | HTTP port |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/cloudkitchenx` | MongoDB connection string |
| `JWT_ACCESS_SECRET` | dev fallback | **Required (`>= 32` chars, non-default) in production** |
| `JWT_REFRESH_SECRET` | dev fallback | **Required (`>= 32` chars, distinct from access secret) in production** |
| `DEFAULT_LOCALE` | `en` | Fallback locale (`en`, `hi`, `gu`) |
| `ALLOW_PUBLIC_BRANCH_REGISTRATION` | `false` | Set `true` to enable `POST /api/v1/auth/register-branch` and the separate "Register Outlet" flow |
| `DEMO_MODE` | `false` | Set `true` in non-production to show one-tap demo role buttons (always `false` in production) |
| `TRUST_PROXY` | `false` | Express `trust proxy` setting (`1` behind Render/Railway/Nginx, `false` locally) |
| `RATE_LIMIT_LOGIN_WINDOW_MS` / `RATE_LIMIT_LOGIN_MAX` / `RATE_LIMIT_LOGIN_IP_MAX` | `900000` / `10` / `100` | Login window, per IP+email cap, and secondary IP-wide cap |
| `RATE_LIMIT_SIGNUP_WINDOW_MS` / `RATE_LIMIT_SIGNUP_MAX` | `3600000` / `10` | Customer sign-up limiter (per IP) |
| `RATE_LIMIT_REFRESH_WINDOW_MS` / `RATE_LIMIT_REFRESH_MAX` | `900000` / `60` | Token refresh limiter (per IP) |
| `RATE_LIMIT_REGISTER_BRANCH_WINDOW_MS` / `RATE_LIMIT_REGISTER_BRANCH_MAX` | `3600000` / `10` | Branch registration limiter (per IP) |
| `RATE_LIMIT_SWITCH_OUTLET_WINDOW_MS` / `RATE_LIMIT_SWITCH_OUTLET_MAX` | `900000` / `30` | Customer restaurant switch limiter (per user) |
| `RATE_LIMIT_ORDER_WINDOW_MS` / `RATE_LIMIT_CUSTOMER_ORDER_MAX` / `RATE_LIMIT_STAFF_ORDER_MAX` | `900000` / `10` / `300` | Order creation limiter (per user: strict for customers, generous for staff) |
| `MAX_UNAPPROVED_CUSTOMER_ORDERS` | `3` | Max simultaneous `PENDING_APPROVAL` orders per customer across all outlets |

## Quick Start

### 1. Install dependencies & configure `.env`
```bash
npm install
cp .env.example .env
```
Ensure MongoDB 8 is running locally on `127.0.0.1:27017` (or start it via `docker compose up -d`).

### 2. Run Migrations & Seed All 12 Outlets
```bash
npm run db:migrate
npm run db:migrate:status
npm run db:seed
npm run db:check-conflicts
```
Migrations applied:
- `001_initial_schema_and_indexes` — Core multi-tenant collections, `$jsonSchema` validators, and compound indexes
- `002_add_customer_role` — Adds least-privilege `CUSTOMER` role to the `users` validator
- `003_menu_item_image_url` — Adds optional `imageUrl` property validation to `menu_items`
- `004_order_approval_workflow` — Adds `approvalStatus` workflow fields, backfills existing orders to `NOT_REQUIRED`, and adds approval indexes

Seeded branches: `CKX-AMD-01` through `CKX-HYD-12` (12 outlets, 48 staff accounts, 24 categories, 24 menu items with dish images, 12 inventory items).  
Demo password for seeded accounts: `CloudKitchen@123` (e.g., `admin@ckx-amd-01.cloudkitchenx.local`).

### 3. Run Development Server & Export OpenAPI YAML
```bash
npm run dev
npm run docs:export
```

### 4. Run Typecheck, Build & Full Test Suite
```bash
npm run typecheck
npm run build
npm test
```

Test suites included (**11 test files, 70 automated tests**):
- `tests/day1-foundation.test.ts` — i18n dictionary parity (`en`/`hi`/`gu`), locale resolution, consistent error envelope
- `tests/day2-auth-rbac-tenant.test.ts` — JWT auth/refresh/expiry, RBAC enforcement, `TenantRepository` & cross-tenant guards
- `tests/day3-crud-pagination-i18n.test.ts` — Paginated CRUD, filters, server-side order totals & status transitions, cross-tenant reference guards
- `tests/day4-openapi-isolation-audit.test.ts` — OpenAPI/Swagger/UI/landing verification, 12-outlet isolation sweep, zero hard-coded `AppError` audit
- `tests/day4-edge-cases.test.ts` — Body `outletId` spoofing, cross-tenant `PATCH`/`DELETE` safety, per-outlet unique keys, pagination boundaries, OpenAPI/Postman parity
- `tests/phase1-security.test.ts` — Removed `/register`, admin-only `/staff`, default-disabled `/register-branch`, zero-`innerHTML` XSS audit, production JWT secret enforcement
- `tests/phase2-ease-of-use.test.ts` — `DEMO_MODE` production lockout, optional-outlet login & localized `OUTLET_REQUIRED`, staff UI hygiene, role-based home defaults, 3-language UI parity, customer sign-up & own-order isolation
- `tests/phase3-design-menu-images.test.ts` — Safe `imageUrl` validation, SVG dish artwork & placeholder serving, seeded food images, `>= 44px` touch targets, light/dark status badge tokens
- `tests/task1-rate-limiting.test.ts` — `TRUST_PROXY` (`X-Forwarded-For`), IP+email login limit + IP safety cap, localized 429 envelopes (`en`/`hi`/`gu`), rate limits on all 6 endpoints, high staff order headroom
- `tests/task2-protect-staff-login.test.ts` — Staff email block on customer sign-up, non-destructive customer conflict reporting, uninterrupted existing-data staff login, password-first multi-outlet login
- `tests/task3-order-approval.test.ts` — Pending-approval customer orders hidden from kitchen board, status-endpoint bypass block, Cashier/Admin-only approval RBAC & tenant isolation, cross-outlet unapproved cap, unchanged staff orders

## Screenshots to Capture

> Capture and save these screenshots into `docs/screenshots/` (see `docs/screenshots/README.md` for exact viewports & themes):

| Screen | Filename | Suggested Viewport & Theme |
|---|---|---|
| **Sign-In, Customer Sign-Up & Separate Register Outlet** | `docs/screenshots/login-and-signup.png` | `1280×800` (Light) |
| **Customer Restaurant Picker (Swiggy/Zomato Style)** | `docs/screenshots/customer-restaurants.png` | `1280×800` or `390×844` (Light) |
| **Cashier Approval Queue & New Order Screen** | `docs/screenshots/cashier-approval-queue.png` | `768×1024` or `390×844` (Light) |
| **Kitchen Board (4-Column Status View)** | `docs/screenshots/kitchen-board-dark.png` | `1280×800` (Dark) |
| **Menu Cards with Food Images & Dietary Badges** | `docs/screenshots/menu-cards-light.png` | `1280×800` (Light) |
| **Manager & Admin Overview (Hindi / Gujarati)** | `docs/screenshots/overview-localized.png` | `1280×800` (Dark or Light, `hi` / `gu`) |

## Localization Examples (`en`, `hi`, `gu`)
Pass `Accept-Language: en`, `hi`, or `gu` (or `?lang=hi` / `?lang=gu`):
```bash
curl -H "Accept-Language: en" http://localhost:4000/api/v1/health?checkDb=true
curl -H "Accept-Language: hi" http://localhost:4000/api/v1/health?checkDb=true
curl -H "Accept-Language: gu" http://localhost:4000/api/v1/health?checkDb=true
```

Sign in with email & password (outlet code is optional unless the same password matches accounts at multiple outlets):
```bash
curl -X POST http://localhost:4000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -H "Accept-Language: gu" \
  -d '{"email":"admin@ckx-amd-01.cloudkitchenx.local","password":"CloudKitchen@123"}'
```

## Deploy on Vercel
CloudKitchenX includes a ready-to-use Vercel serverless wrapper ([api/index.js](api/index.js)) and [vercel.json](vercel.json):
1. Import the GitHub repository into [Vercel](https://vercel.com/new).
2. Set the required Environment Variables in **Project Settings → Environment Variables**:
   - `NODE_ENV=production`
   - `MONGODB_URI` (MongoDB Atlas connection string with `/cloudkitchenx`)
   - `JWT_ACCESS_SECRET` (random 32+ character secret)
   - `JWT_REFRESH_SECRET` (different random 32+ character secret)
   - `TRUST_PROXY=1`
   - `DEFAULT_LOCALE=en`
   - `ALLOW_PUBLIC_BRANCH_REGISTRATION=false` (or `true` to enable Register Outlet)
3. Deploy — `/`, `/ui`, `/docs`, `/openapi.yaml`, and `/api/v1/*` will all be live under your `.vercel.app` URL.

## License
Licensed under the [MIT License](LICENSE).
