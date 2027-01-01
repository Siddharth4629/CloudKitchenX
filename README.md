# CloudKitchenX — Multi-Tenant Cloud Kitchen Platform

[![CI](https://github.com/Siddharth4629/CloudKitchenX/actions/workflows/ci.yml/badge.svg)](https://github.com/Siddharth4629/CloudKitchenX/actions/workflows/ci.yml)

A secure, multi-tenant cloud kitchen REST API and staff/customer dashboard serving a **12-outlet cloud-kitchen network** on a shared MongoDB database where branches can **never** view, modify, or reference each other's data. Built with JWT role-based access control (RBAC), mobile/tablet-first kitchen UX, food menu photos with automatic placeholders, OpenAPI 3.0 documentation, and **English (`en`), Hindi (`hi`), and Gujarati (`gu`) localization from day one**.

## Live Local URLs (when running `npm run dev`)
- **Landing Page:** http://localhost:4000/
- **Kitchen & Customer Dashboard:** http://localhost:4000/ui
- **Interactive Swagger / OpenAPI UI:** http://localhost:4000/docs
- **OpenAPI Spec (JSON / YAML):** http://localhost:4000/openapi.json | http://localhost:4000/openapi.yaml
- **Postman Collection v2.1:** `postman/CloudKitchenX.postman_collection.json`
- **Project Report:** [docs/PROJECT_REPORT.md](docs/PROJECT_REPORT.md)
- **Health Check (DB + i18n):** http://localhost:4000/api/v1/health?checkDb=true&lang=en

## Tech Stack
- **Runtime & Framework:** Node.js 22, TypeScript, Express
- **Database & ODM:** MongoDB 8.0, Mongoose, custom versioned migration runner (`_migrations` collection, strict `$jsonSchema` validators, tenant-first compound indexes)
- **Authentication & Security:** JWT (`access` + `refresh` tokens with `tokenType` enforcement), `bcryptjs`, Helmet CSP, strict production secret validation, XSS-safe DOM rendering (zero `innerHTML`)
- **Frontend:** Plain HTML, CSS, and vanilla JavaScript in `public/` (no heavy framework dependencies), mobile & tablet first (`>= 44px` touch targets), Light & Dark themes
- **Validation & Docs:** Zod, OpenAPI 3.0.3 (`swagger-ui-express`, exported `openapi.yaml`)
- **Testing & CI:** Vitest + Supertest (58 automated tests) + GitHub Actions workflow (`.github/workflows/ci.yml`)

## Security Highlights
- **No Public Staff Self-Registration:** `POST /api/v1/auth/register` is removed (`404`). Only an authenticated `OUTLET_ADMIN` can add staff, and strictly to their own outlet via `POST /api/v1/staff`.
- **Separate Flag-Gated Outlet Registration:** `POST /api/v1/auth/register-branch` is disabled by default (`403 BRANCH_REGISTRATION_DISABLED`). Enable it only when needed with `ALLOW_PUBLIC_BRANCH_REGISTRATION=true`.
- **Least-Privilege Customer Sign-Up:** Public `POST /api/v1/auth/customer-signup` requires only name, email, and password (no restaurant selection required), uses a strict schema (rejects any `role` field), and creates a `CUSTOMER` account that can switch restaurants (`POST /api/v1/auth/switch-outlet`, blocked with `403` for all staff), browse menus, place direct orders, and view only their own orders.
- **Production JWT Secret Enforcement:** In `NODE_ENV=production`, the server refuses to start if `JWT_ACCESS_SECRET` or `JWT_REFRESH_SECRET` is missing, shorter than 32 characters, identical, or uses a default/placeholder string.
- **Demo Mode Lockout:** `DEMO_MODE` defaults to `false` and is **always forced `false` in production**, even if set in environment variables.
- **XSS-Safe UI & Image URLs:** `public/app.js` and `public/landing.js` build all DOM elements safely with `document.createElement` and `textContent` (zero `innerHTML`). Menu item `imageUrl` validation allows only `/ui/images/<file>` or `http(s)://` URLs.

## Multi-Tenant Isolation Architecture
Every tenant-scoped collection (`users`, `menu_categories`, `menu_items`, `orders`, `inventory_items`) enforces isolation across four layers:
1. **Schema & Index Layer:** Mandatory, `immutable: true` `outletId` validated by Mongoose and MongoDB `$jsonSchema`, with tenant-first compound indexes.
2. **Auth & Guard Layer (`src/middleware/auth.ts`):** `outletId` is extracted solely from the signed JWT claim — any mismatched `outletId` in headers, query params, or request body returns `403 TENANT_MISMATCH`.
3. **Repository Layer (`src/db/tenantScope.ts`):** `TenantRepository<T>` unconditionally binds `{ outletId }` onto every read, count, create, update, and delete query and strips `outletId` mutation attempts.
4. **Non-Leakage Layer:** Cross-tenant lookups or foreign references always return `404 NOT_FOUND` so resource existence is never disclosed.

## Role-Based Access Control (RBAC) & Role Home Screens
| Role | Default Home Screen | Key Permissions |
|---|---|---|
| `OUTLET_ADMIN` | **Overview** (KPIs, active orders, low stock) | Full branch access: team management (`/staff`), menu, orders, kitchen board, stock |
| `KITCHEN_MANAGER` | **Overview** | Menu management, kitchen board status updates, stock management |
| `KITCHEN_STAFF` | **Kitchen Board** (4-column board + big buttons + new-order chime) | View menu & stock, move orders across `New → Confirmed → Cooking → Ready → Handed Over` |
| `CASHIER` | **New Order** (counter form with `−`/`+` stepper & auto total) | Browse menu, create orders, view kitchen board |
| `CUSTOMER` | **New Order** (direct ordering + **My Orders** live tracker) | Read-only menu browsing, place direct orders, view **only their own orders** |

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
| `ALLOW_PUBLIC_BRANCH_REGISTRATION` | `false` | Set `true` to enable `POST /api/v1/auth/register-branch` and the separate "Register Outlet" button |
| `DEMO_MODE` | `false` | Set `true` in non-production to show one-tap demo role sign-in buttons (always `false` in production) |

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
```
Migrations applied:
- `001_initial_schema_and_indexes` — Core multi-tenant collections, `$jsonSchema` validators, and compound indexes
- `002_add_customer_role` — Adds least-privilege `CUSTOMER` role to the `users` validator
- `003_menu_item_image_url` — Adds optional `imageUrl` property validation to `menu_items`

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

Test suites included (**8 test files, 58 automated tests**):
- `tests/day1-foundation.test.ts` — i18n dictionary parity (`en`/`hi`/`gu`), locale resolution, consistent error envelope
- `tests/day2-auth-rbac-tenant.test.ts` — JWT auth/refresh/expiry, RBAC enforcement, `TenantRepository` & cross-tenant guards
- `tests/day3-crud-pagination-i18n.test.ts` — Paginated CRUD, filters, server-side order totals & status transitions, cross-tenant reference guards
- `tests/day4-openapi-isolation-audit.test.ts` — OpenAPI/Swagger/UI/landing verification, 12-outlet isolation sweep, zero hard-coded `AppError` audit
- `tests/day4-edge-cases.test.ts` — Body `outletId` spoofing, cross-tenant `PATCH`/`DELETE` safety, per-outlet unique keys, pagination boundaries, OpenAPI/Postman parity
- `tests/phase1-security.test.ts` — Removed `/register`, admin-only `/staff`, default-disabled `/register-branch`, zero-`innerHTML` XSS audit, production JWT secret enforcement
- `tests/phase2-ease-of-use.test.ts` — `DEMO_MODE` production lockout, optional-outlet login & localized `OUTLET_REQUIRED`, staff UI hygiene, role-based home defaults, 3-language UI parity, customer sign-up & own-order isolation
- `tests/phase3-design-menu-images.test.ts` — Safe `imageUrl` validation (rejects `javascript:`/`data:`/traversal), SVG dish artwork & placeholder serving, seeded food images, `>= 44px` touch targets, light/dark status badge tokens

## Screenshots

> Add your UI screenshots to `docs/screenshots/` using the filenames below (see `docs/screenshots/README.md`).

| Screen | Preview |
|---|---|
| **Sign-In, Customer Sign-Up & Separate Register Outlet** | ![Sign-In and Customer Sign-Up](docs/screenshots/login-and-signup.png) |
| **Kitchen Board (4-Column Status View, Dark Mode)** | ![Kitchen Board Dark Theme](docs/screenshots/kitchen-board-dark.png) |
| **Cashier New Order Screen (Tablet / Mobile)** | ![Cashier New Order Mobile](docs/screenshots/cashier-new-order-mobile.png) |
| **Menu Cards with Food Images & Dietary Badges (Light Mode)** | ![Menu Cards with Food Photos](docs/screenshots/menu-cards-light.png) |
| **Manager & Admin Overview Dashboard (Hindi / Gujarati)** | ![Overview Dashboard Localized](docs/screenshots/overview-localized.png) |

## Localization Examples (`en`, `hi`, `gu`)
Pass `Accept-Language: en`, `hi`, or `gu` (or `?lang=hi` / `?lang=gu`):
```bash
curl -H "Accept-Language: en" http://localhost:4000/api/v1/health?checkDb=true
curl -H "Accept-Language: hi" http://localhost:4000/api/v1/health?checkDb=true
curl -H "Accept-Language: gu" http://localhost:4000/api/v1/health?checkDb=true
```

Sign in with email & password (outlet code is optional unless the same email exists in multiple outlets):
```bash
curl -X POST http://localhost:4000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -H "Accept-Language: gu" \
  -d '{"email":"admin@ckx-amd-01.cloudkitchenx.local","password":"CloudKitchen@123"}'
```
