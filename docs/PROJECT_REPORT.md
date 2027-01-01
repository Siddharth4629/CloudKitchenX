# CloudKitchenX — Project Report

## 1. Executive Summary
**CloudKitchenX** is a multi-tenant cloud-kitchen REST API and web dashboard built with **Node.js 22, TypeScript, Express, MongoDB 8.0 (Mongoose), Zod, and vanilla HTML/CSS/JavaScript**. It serves **12 isolated cloud-kitchen outlets** on a shared MongoDB database while guaranteeing that no branch can view, modify, or reference another branch's records.

The application supports **English (`en`), Hindi (`hi`), and Gujarati (`gu`)** across all API responses, validation messages, menu catalogs, dietary tags, order statuses, and dashboard screens.

---

## 2. System Architecture

### Multi-Tenant Isolation (4-Layer Enforcement)
1. **Database Schema & Indexes:** Every tenant-scoped collection (`users`, `menu_categories`, `menu_items`, `orders`, `inventory_items`) enforces a mandatory, immutable `outletId` via Mongoose schemas, MongoDB `$jsonSchema` validators, and tenant-first compound indexes.
2. **JWT Authentication & Spoofing Guard (`src/middleware/auth.ts`):** `outletId` is read strictly from signed JWT claims. Any request attempting to pass a mismatched `outletId` in headers (`X-Outlet-Id`), query params, or JSON body is immediately rejected with `403 TENANT_MISMATCH`.
3. **Repository Scoping (`src/db/tenantScope.ts`):** `TenantRepository<T>` automatically injects `{ outletId }` into every `find`, `findOne`, `findById`, `count`, `exists`, `create`, `updateById`, and `deleteById` query.
4. **Non-Leaking Lookups:** Cross-tenant IDs and foreign references always return `404 NOT_FOUND` without disclosing existence.

### Database Migrations (`src/db/migrations/`)
| Migration | Purpose |
|---|---|
| `001_initial_schema_and_indexes` | Creates collections, strict `$jsonSchema` validators, and tenant-first compound indexes |
| `002_add_customer_role` | Adds the least-privilege `CUSTOMER` role to the `users` validator |
| `003_menu_item_image_url` | Adds optional `imageUrl` validation to the `menu_items` validator |

---

## 3. Role-Based Access Control (RBAC)

| Role | Default Home View | Capabilities |
|---|---|---|
| `OUTLET_ADMIN` | Overview | Full outlet administration: team management (`/staff`), menu, orders, kitchen board, stock |
| `KITCHEN_MANAGER` | Overview | Menu catalog, kitchen order transitions, stock restocking |
| `KITCHEN_STAFF` | Kitchen Board (4-column) | View menu/stock, advance orders (`New → Confirmed → Cooking → Ready → Handed Over`) |
| `CASHIER` | New Order (POS counter) | Browse menu, take orders with automatic server-side totals, view kitchen board |
| `CUSTOMER` | New Order + My Orders | Sign up without picking a restaurant, switch restaurants (`POST /auth/switch-outlet`), browse menus read-only, place direct orders, and view **only their own orders** |

---

## 4. Key Enhancements Completed

### Phase 1: Security Hardening
- Removed public staff self-registration (`POST /api/v1/auth/register` → `404`). Only an authenticated `OUTLET_ADMIN` can add staff to their own outlet via `POST /api/v1/staff`.
- Disabled public branch registration (`POST /api/v1/auth/register-branch`) by default behind `ALLOW_PUBLIC_BRANCH_REGISTRATION=true`.
- Eliminated all `innerHTML` / `outerHTML` / `insertAdjacentHTML` / `document.write` sinks in `public/app.js` and `public/landing.js` to prevent stored XSS.
- Enforced strong, distinct, `>= 32`-character JWT secrets in production (`parseEnv` refuses startup on missing, short, identical, or default/placeholder secrets).

### Phase 2: Ease of Use & Customer Flow
- Simplified login (`outletCode` optional unless the same email exists in multiple branches, returning localized `400 OUTLET_REQUIRED`).
- Added one-tap demo role buttons strictly behind `DEMO_MODE=true` (forced `false` in production).
- Added a separate least-privilege **Customer Sign Up** (`POST /api/v1/auth/customer-signup`) requiring only name, email, and password, plus `POST /api/v1/auth/switch-outlet` (locked to `CUSTOMER`, returning `403` for all staff) and kept **Register Outlet** as a separate onboarding option.
- Replaced developer jargon with everyday kitchen language in `en`, `hi`, and `gu`, moved API/isolation controls out of staff screens, added role-based home routing, loading/empty/retryable error states, and a Web Audio new-order chime with highlight pulse and mute toggle.

### Phase 3: Mobile/Tablet-First Design & Dish Photos
- Enforced `>= 44px` touch targets (`--touch-min: 44px`) across all interactive controls, keyboard focus outlines, and responsive breakpoints for tablets (`<= 1180px`), compact screens (`<= 980px`), and phones (`<= 640px`).
- Harmonized Light and Dark theme semantic tokens and updated all status, dietary, availability, and stock badges to pair a colored indicator dot with clear localized text.
- Added safe `imageUrl` support on `MenuItem` (rejects `javascript:`, `data:`, and traversal URLs), seeded local SVG dish artwork (`public/images/dish-bowl.svg`, `dish-drink.svg`, `dish-wrap.svg`), and wired automatic fallback to `public/images/dish-placeholder.svg`.

### Phase 4: Documentation & CI
- Updated `README.md` with current security flags, role workflows, environment variables, and screenshot placeholders (`docs/screenshots/README.md`).
- Added GitHub Actions CI (`.github/workflows/ci.yml`) running Node 22 + MongoDB 8.0 for typecheck, build, migrations, seeding, and full integration tests on every push and pull request.

---

## 5. Verification Summary
- **TypeScript Typecheck (`npm run typecheck`):** Passed (0 errors)
- **Production Build (`npm run build`):** Passed (0 errors)
- **OpenAPI Spec Export (`npm run docs:export`):** Synced `openapi.yaml`
- **Automated Test Suite (`npm test`):** **8 test files passed, 58/58 tests passed**
  - `tests/day1-foundation.test.ts` (7 tests)
  - `tests/day2-auth-rbac-tenant.test.ts` (10 tests)
  - `tests/day3-crud-pagination-i18n.test.ts` (8 tests)
  - `tests/day4-openapi-isolation-audit.test.ts` (4 tests)
  - `tests/day4-edge-cases.test.ts` (7 tests)
  - `tests/phase1-security.test.ts` (10 tests)
  - `tests/phase2-ease-of-use.test.ts` (7 tests)
  - `tests/phase3-design-menu-images.test.ts` (5 tests)
