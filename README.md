# CloudKitchenX — Multi-Tenant REST API (Food & Beverage)

A production-ready multi-tenant REST API for a **12-outlet cloud-kitchen network** sharing a single MongoDB database where branches can **never** view, modify, or reference each other's data. Built with JWT role-based access control (RBAC), pagination, validation, consistent error formatting, OpenAPI 3.0 / Swagger documentation, a visual demo dashboard, and **English (`en`), Hindi (`hi`), and Gujarati (`gu`) localization from day one**.

## Live Local URLs (when running `npm run dev`)
- **Visual Web Dashboard:** http://localhost:4000/ui
- **Interactive Swagger / OpenAPI UI:** http://localhost:4000/docs
- **OpenAPI Spec (JSON / YAML):** http://localhost:4000/openapi.json | http://localhost:4000/openapi.yaml
- **API Overview:** http://localhost:4000/
- **Health Check (DB + i18n):** http://localhost:4000/api/v1/health?checkDb=true&lang=en

## Tech Stack
- **Runtime & Framework:** Node.js 22, TypeScript, Express
- **Database & ODM:** MongoDB 8.0, Mongoose, custom versioned migration runner (`_migrations` collection, MongoDB `$jsonSchema` validators, tenant-first compound indexes)
- **Authentication & Security:** JWT (`access` + `refresh` tokens with `tokenType` enforcement), `bcryptjs`, Helmet, CORS
- **Validation & Docs:** Zod, OpenAPI 3.0.3 (`swagger-ui-express`, exported `openapi.yaml`)
- **Testing:** Vitest + Supertest (live MongoDB integration & isolation tests)

## Multi-Tenant Isolation Architecture
Every tenant-scoped collection (`users`, `menu_categories`, `menu_items`, `orders`, `inventory_items`) enforces isolation across four layers:
1. **Schema & Index Layer:** Mandatory, `immutable: true` `outletId` validated by both Mongoose and MongoDB `$jsonSchema`, with tenant-first compound indexes (e.g., `{ outletId: 1, status: 1, createdAt: -1 }`, `{ outletId: 1, sku: 1 }` unique).
2. **Auth & Guard Layer (`src/middleware/auth.ts`):** `outletId` is extracted solely from the signed JWT claim — any attempt to pass a mismatched `outletId` via `X-Outlet-Id` header, query param, or request body is immediately rejected with `403 TENANT_MISMATCH`.
3. **Repository Layer (`src/db/tenantScope.ts`):** `TenantRepository<T>` unconditionally binds `{ outletId }` onto every `find`, `findOne`, `findById`, `count`, `exists`, `create`, `updateById`, and `deleteById` query and strips any `outletId` mutation attempts.
4. **Reference & Non-Leakage Layer:** Cross-tenant IDs (e.g., referencing another outlet's `categoryId` or `menuItemId`, or fetching another outlet's resource by ID) always return `404 NOT_FOUND` so resource existence is never leaked.

## Role-Based Access Control (RBAC) Matrix
| Capability | `OUTLET_ADMIN` | `KITCHEN_MANAGER` | `KITCHEN_STAFF` | `CASHIER` |
|---|:---:|:---:|:---:|:---:|
| Read active outlet (`GET /outlet/me`) | Yes | Yes | Yes | Yes |
| Read & manage staff (`/staff`) | Yes | — | — | — |
| Read menu categories & items | Yes | Yes | Yes | Yes |
| Manage menu categories & items | Yes | Yes | — | — |
| Read orders (`GET /orders`) | Yes | Yes | Yes | Yes |
| Create orders (`POST /orders`) | Yes | — | — | Yes |
| Update order status (`PATCH /orders/:id/status`) | Yes | Yes | Yes | — |
| Read inventory (`GET /inventory`) | Yes | Yes | Yes | — |
| Manage inventory (`POST/PATCH/DELETE /inventory`) | Yes | Yes | — | — |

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
Seeded branches: `CKX-AMD-01` through `CKX-HYD-12` (12 outlets, 48 staff users, 24 categories, 24 menu items, 12 inventory items).  
Seeded password for all demo accounts: `CloudKitchen@123` (e.g., `admin@ckx-amd-01.cloudkitchenx.local`).

### 3. Run Development Server & Export OpenAPI YAML
```bash
npm run dev
npm run docs:export
```

### 4. Run Full Test Suite & Type Checks
```bash
npm run typecheck
npm run build
npm test
```

## Localization Examples (`en`, `hi`, `gu`)
Pass `Accept-Language: en`, `hi`, or `gu` (or `?lang=hi` / `?lang=gu`):
```bash
curl -H "Accept-Language: en" http://localhost:4000/api/v1/health?checkDb=true
curl -H "Accept-Language: hi" http://localhost:4000/api/v1/health?checkDb=true
curl -H "Accept-Language: gu" http://localhost:4000/api/v1/health?checkDb=true
```

Login and fetch localized menu items in Gujarati:
```bash
curl -X POST http://localhost:4000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -H "Accept-Language: gu" \
  -d '{"outletCode":"CKX-AMD-01","email":"admin@ckx-amd-01.cloudkitchenx.local","password":"CloudKitchen@123"}'
```
