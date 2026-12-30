import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../src/app';
import { connectDatabase, disconnectDatabase } from '../src/db/connection';
import gu from '../src/i18n/locales/gu.json';
import hi from '../src/i18n/locales/hi.json';
import {
  InventoryItemModel,
  MenuCategoryModel,
  MenuItemModel,
  OrderModel,
  OutletModel,
  UserModel,
} from '../src/models';

describe('Day 3: Paginated CRUD, Filtering, Order Workflows, i18n & Cross-Tenant Isolation', () => {
  const app = createApp();

  const cleanupIds = {
    staff: [] as string[],
    categories: [] as string[],
    menuItems: [] as string[],
    orders: [] as string[],
    inventory: [] as string[],
  };

  let outlet1Id = '';
  let outlet2Id = '';
  let o1AdminToken = '';
  let o1AdminUserId = '';
  let o1ManagerToken = '';
  let o1ChefToken = '';
  let o1CashierToken = '';
  let o2AdminToken = '';

  let o1SeedCategoryId = '';
  let o2SeedCategoryId = '';
  let o1SeedMenuItemId = '';
  let o2SeedMenuItemId = '';

  beforeAll(async () => {
    await connectDatabase();

    const [outlet1, outlet2] = await Promise.all([
      OutletModel.findOne({ code: 'CKX-AMD-01' }).exec(),
      OutletModel.findOne({ code: 'CKX-MUM-05' }).exec(),
    ]);

    if (!outlet1 || !outlet2) {
      throw new Error('Seeded outlets CKX-AMD-01 and CKX-MUM-05 are required.');
    }

    outlet1Id = outlet1._id.toString();
    outlet2Id = outlet2._id.toString();

    const login = async (outletCode: string, email: string) => {
      const res = await request(app).post('/api/v1/auth/login').send({
        outletCode,
        email,
        password: 'CloudKitchen@123',
      });
      expect(res.status).toBe(200);
      return res.body.data as {
        accessToken: string;
        user: { id: string };
      };
    };

    const o1Admin = await login('CKX-AMD-01', 'admin@ckx-amd-01.cloudkitchenx.local');
    o1AdminToken = o1Admin.accessToken;
    o1AdminUserId = o1Admin.user.id;

    o1ManagerToken = (await login('CKX-AMD-01', 'manager@ckx-amd-01.cloudkitchenx.local'))
      .accessToken;
    o1ChefToken = (await login('CKX-AMD-01', 'chef@ckx-amd-01.cloudkitchenx.local')).accessToken;
    o1CashierToken = (await login('CKX-AMD-01', 'cashier@ckx-amd-01.cloudkitchenx.local'))
      .accessToken;
    o2AdminToken = (await login('CKX-MUM-05', 'admin@ckx-mum-05.cloudkitchenx.local')).accessToken;

    const [o1Cat, o2Cat, o1Item, o2Item] = await Promise.all([
      MenuCategoryModel.findOne({ outletId: outlet1._id, slug: 'signature-bowls' }).exec(),
      MenuCategoryModel.findOne({ outletId: outlet2._id, slug: 'signature-bowls' }).exec(),
      MenuItemModel.findOne({ outletId: outlet1._id, sku: 'BOWL-PNR-01' }).exec(),
      MenuItemModel.findOne({ outletId: outlet2._id, sku: 'BOWL-PNR-01' }).exec(),
    ]);

    o1SeedCategoryId = o1Cat!._id.toString();
    o2SeedCategoryId = o2Cat!._id.toString();
    o1SeedMenuItemId = o1Item!._id.toString();
    o2SeedMenuItemId = o2Item!._id.toString();
  });

  afterAll(async () => {
    await Promise.all([
      cleanupIds.orders.length > 0
        ? OrderModel.deleteMany({ _id: { $in: cleanupIds.orders } })
        : Promise.resolve(),
      cleanupIds.menuItems.length > 0
        ? MenuItemModel.deleteMany({ _id: { $in: cleanupIds.menuItems } })
        : Promise.resolve(),
      cleanupIds.categories.length > 0
        ? MenuCategoryModel.deleteMany({ _id: { $in: cleanupIds.categories } })
        : Promise.resolve(),
      cleanupIds.inventory.length > 0
        ? InventoryItemModel.deleteMany({ _id: { $in: cleanupIds.inventory } })
        : Promise.resolve(),
      cleanupIds.staff.length > 0
        ? UserModel.deleteMany({ _id: { $in: cleanupIds.staff } })
        : Promise.resolve(),
    ]);
    await disconnectDatabase();
  });

  describe('Menu Categories (CRUD, Pagination, Localization & Isolation)', () => {
    it('returns paginated categories localized in Hindi and Gujarati strictly for the logged-in outlet', async () => {
      const hiRes = await request(app)
        .get('/api/v1/categories?page=1&limit=1')
        .set('Accept-Language', 'hi')
        .set('Authorization', `Bearer ${o1AdminToken}`);

      expect(hiRes.status).toBe(200);
      expect(hiRes.body.data).toHaveLength(1);
      expect(hiRes.body.data[0].outletId).toBe(outlet1Id);
      expect(hiRes.body.data[0].name).toBe('सिग्नेचर बाउल्स');
      expect(hiRes.body.meta).toMatchObject({
        page: 1,
        limit: 1,
        total: 2,
        totalPages: 2,
        hasNext: true,
        hasPrev: false,
        locale: 'hi',
      });

      const guRes = await request(app)
        .get('/api/v1/categories?page=2&limit=1')
        .set('Accept-Language', 'gu')
        .set('Authorization', `Bearer ${o1AdminToken}`);

      expect(guRes.status).toBe(200);
      expect(guRes.body.data).toHaveLength(1);
      expect(guRes.body.data[0].name).toBe('પીણાં');
      expect(guRes.body.meta).toMatchObject({
        page: 2,
        hasNext: false,
        hasPrev: true,
      });
    });

    it('supports category create/update/delete, blocks deleting non-empty categories, and enforces RBAC & tenant isolation', async () => {
      // Cashier cannot create categories
      const forbiddenRes = await request(app)
        .post('/api/v1/categories')
        .set('Authorization', `Bearer ${o1CashierToken}`)
        .send({
          slug: 'desserts-test',
          nameI18n: { en: 'Desserts', hi: 'मिठाई', gu: 'મીઠાઈ' },
        });
      expect(forbiddenRes.status).toBe(403);

      // Kitchen manager can create category
      const createRes = await request(app)
        .post('/api/v1/categories')
        .set('Accept-Language', 'gu')
        .set('Authorization', `Bearer ${o1ManagerToken}`)
        .send({
          slug: 'desserts-day3-test',
          sortOrder: 5,
          nameI18n: { en: 'Desserts', hi: 'मिठाई', gu: 'મીઠાઈ' },
        });
      expect(createRes.status).toBe(201);
      expect(createRes.body.data.name).toBe('મીઠાઈ');
      const createdId = createRes.body.data.id as string;
      cleanupIds.categories.push(createdId);

      // Outlet 2 cannot view, update, or delete Outlet 1's category
      expect(
        (
          await request(app)
            .get(`/api/v1/categories/${createdId}`)
            .set('Authorization', `Bearer ${o2AdminToken}`)
        ).status
      ).toBe(404);
      expect(
        (
          await request(app)
            .patch(`/api/v1/categories/${createdId}`)
            .set('Authorization', `Bearer ${o2AdminToken}`)
            .send({ sortOrder: 99 })
        ).status
      ).toBe(404);
      expect(
        (
          await request(app)
            .delete(`/api/v1/categories/${createdId}`)
            .set('Authorization', `Bearer ${o2AdminToken}`)
        ).status
      ).toBe(404);

      // Cannot delete seeded category that has menu items
      const nonEmptyDel = await request(app)
        .delete(`/api/v1/categories/${o1SeedCategoryId}`)
        .set('Accept-Language', 'gu')
        .set('Authorization', `Bearer ${o1AdminToken}`);
      expect(nonEmptyDel.status).toBe(409);
      expect(nonEmptyDel.body.error.code).toBe('CATEGORY_HAS_ITEMS');
      expect(nonEmptyDel.body.error.message).toBe(gu['error.categoryHasItems']);

      // Update & delete the empty test category
      const patchRes = await request(app)
        .patch(`/api/v1/categories/${createdId}`)
        .set('Authorization', `Bearer ${o1ManagerToken}`)
        .send({ sortOrder: 10 });
      expect(patchRes.status).toBe(200);
      expect(patchRes.body.data.sortOrder).toBe(10);

      const delRes = await request(app)
        .delete(`/api/v1/categories/${createdId}`)
        .set('Authorization', `Bearer ${o1ManagerToken}`);
      expect(delRes.status).toBe(200);
    });
  });

  describe('Menu Items (Filtering, Localization & Cross-Tenant Category Guard)', () => {
    it('filters menu items by dietaryType and returns localized dietaryLabel', async () => {
      const res = await request(app)
        .get('/api/v1/menu-items?dietaryType=JAIN')
        .set('Accept-Language', 'hi')
        .set('Authorization', `Bearer ${o1CashierToken}`);

      expect(res.status).toBe(200);
      expect(res.body.data).toHaveLength(1);
      expect(res.body.data[0].sku).toBe('BEV-CHAS-01');
      expect(res.body.data[0].name).toBe('मसाला छाछ');
      expect(res.body.data[0].dietaryLabel).toBe(hi['dietary.JAIN']);
    });

    it('rejects creating a menu item referencing another outlet categoryId', async () => {
      const res = await request(app)
        .post('/api/v1/menu-items')
        .set('Accept-Language', 'hi')
        .set('Authorization', `Bearer ${o1AdminToken}`)
        .send({
          categoryId: o2SeedCategoryId,
          sku: 'CROSS-TENANT-01',
          pricePaise: 15000,
          nameI18n: { en: 'Forbidden Item', hi: 'निषिद्ध आइटम', gu: 'પ્રતિબંધિત આઇટમ' },
        });

      expect(res.status).toBe(404);
      expect(res.body.error.code).toBe('CATEGORY_NOT_FOUND');
      expect(res.body.error.message).toBe(hi['error.categoryNotFound']);
    });

    it('creates, updates, isolates, and deletes a menu item within Outlet 1', async () => {
      const createRes = await request(app)
        .post('/api/v1/menu-items')
        .set('Authorization', `Bearer ${o1ManagerToken}`)
        .send({
          categoryId: o1SeedCategoryId,
          sku: 'DAY3-THALI-01',
          pricePaise: 29900,
          dietaryType: 'VEG',
          prepTimeMins: 20,
          nameI18n: { en: 'Gujarati Mini Thali', hi: 'गुजराती मिनी थाली', gu: 'ગુજરાતી મિની થાળી' },
        });
      expect(createRes.status).toBe(201);
      const itemId = createRes.body.data.id as string;
      cleanupIds.menuItems.push(itemId);

      // Outlet 2 cannot read or modify it
      expect(
        (
          await request(app)
            .get(`/api/v1/menu-items/${itemId}`)
            .set('Authorization', `Bearer ${o2AdminToken}`)
        ).status
      ).toBe(404);

      const updateRes = await request(app)
        .patch(`/api/v1/menu-items/${itemId}`)
        .set('Authorization', `Bearer ${o1ManagerToken}`)
        .send({ pricePaise: 31900, isAvailable: false });
      expect(updateRes.status).toBe(200);
      expect(updateRes.body.data.pricePaise).toBe(31900);
      expect(updateRes.body.data.isAvailable).toBe(false);

      const delRes = await request(app)
        .delete(`/api/v1/menu-items/${itemId}`)
        .set('Authorization', `Bearer ${o1ManagerToken}`);
      expect(delRes.status).toBe(200);
    });
  });

  describe('Orders (Creation, Status Transitions, RBAC & Cross-Tenant Menu Item Guard)', () => {
    it('creates an order, computes total server-side, transitions status, and rejects invalid transitions & cross-tenant items', async () => {
      // Cross-tenant menuItemId must be rejected
      const crossOrder = await request(app)
        .post('/api/v1/orders')
        .set('Accept-Language', 'gu')
        .set('Authorization', `Bearer ${o1CashierToken}`)
        .send({
          channel: 'SWIGGY',
          customerName: 'Aarav Patel',
          items: [{ menuItemId: o2SeedMenuItemId, quantity: 2 }],
        });
      expect(crossOrder.status).toBe(404);
      expect(crossOrder.body.error.code).toBe('MENU_ITEM_NOT_FOUND');
      expect(crossOrder.body.error.message).toBe(gu['error.menuItemNotFound']);

      // Kitchen staff cannot create orders
      const chefCreate = await request(app)
        .post('/api/v1/orders')
        .set('Authorization', `Bearer ${o1ChefToken}`)
        .send({
          customerName: 'Aarav Patel',
          items: [{ menuItemId: o1SeedMenuItemId, quantity: 1 }],
        });
      expect(chefCreate.status).toBe(403);

      // Cashier creates a valid order in Outlet 1
      const createRes = await request(app)
        .post('/api/v1/orders')
        .set('Accept-Language', 'gu')
        .set('Authorization', `Bearer ${o1CashierToken}`)
        .send({
          channel: 'ZOMATO',
          customerName: 'Riya Shah',
          customerPhone: '+91-9876543210',
          items: [{ menuItemId: o1SeedMenuItemId, quantity: 2, specialInstructions: 'Less spicy' }],
        });

      expect(createRes.status).toBe(201);
      expect(createRes.body.data.outletId).toBe(outlet1Id);
      expect(createRes.body.data.totalPaise).toBe(24900 * 2);
      expect(createRes.body.data.status).toBe('PENDING');
      expect(createRes.body.data.statusLabel).toBe(gu['orderStatus.PENDING']);
      expect(createRes.body.data.items[0].name).toBe('સ્મોકી પનીર ટિક્કા બાઉલ');
      const orderId = createRes.body.data.id as string;
      cleanupIds.orders.push(orderId);

      // Cashier cannot change kitchen order status
      const cashierStatus = await request(app)
        .patch(`/api/v1/orders/${orderId}/status`)
        .set('Authorization', `Bearer ${o1CashierToken}`)
        .send({ status: 'CONFIRMED' });
      expect(cashierStatus.status).toBe(403);

      // Invalid transition PENDING -> COMPLETED must fail with localized message
      const invalidTransition = await request(app)
        .patch(`/api/v1/orders/${orderId}/status`)
        .set('Accept-Language', 'hi')
        .set('Authorization', `Bearer ${o1ChefToken}`)
        .send({ status: 'COMPLETED' });
      expect(invalidTransition.status).toBe(400);
      expect(invalidTransition.body.error.code).toBe('INVALID_STATUS_TRANSITION');
      expect(invalidTransition.body.error.message).toContain(hi['orderStatus.PENDING']);
      expect(invalidTransition.body.error.message).toContain(hi['orderStatus.COMPLETED']);

      // Valid lifecycle: PENDING -> CONFIRMED -> PREPARING -> READY -> COMPLETED
      for (const nextStatus of ['CONFIRMED', 'PREPARING', 'READY', 'COMPLETED']) {
        const step = await request(app)
          .patch(`/api/v1/orders/${orderId}/status`)
          .set('Authorization', `Bearer ${o1ChefToken}`)
          .send({ status: nextStatus });
        expect(step.status).toBe(200);
        expect(step.body.data.status).toBe(nextStatus);
      }

      // Outlet 2 cannot see or update Outlet 1's order
      const o2List = await request(app)
        .get('/api/v1/orders')
        .set('Authorization', `Bearer ${o2AdminToken}`);
      expect(o2List.status).toBe(200);
      const leaked = (o2List.body.data as Array<{ id: string }>).find((o) => o.id === orderId);
      expect(leaked).toBeUndefined();

      const o2Get = await request(app)
        .get(`/api/v1/orders/${orderId}`)
        .set('Authorization', `Bearer ${o2AdminToken}`);
      expect(o2Get.status).toBe(404);
    });
  });

  describe('Staff CRUD & Inventory Low-Stock Filtering', () => {
    it('supports Staff CRUD, prevents self-deletion, and enforces tenant isolation', async () => {
      // Cannot delete self
      const selfDel = await request(app)
        .delete(`/api/v1/staff/${o1AdminUserId}`)
        .set('Accept-Language', 'hi')
        .set('Authorization', `Bearer ${o1AdminToken}`);
      expect(selfDel.status).toBe(400);
      expect(selfDel.body.error.code).toBe('CANNOT_MODIFY_SELF');
      expect(selfDel.body.error.message).toBe(hi['error.cannotModifySelf']);

      // Create new staff member in Outlet 1
      const createRes = await request(app)
        .post('/api/v1/staff')
        .set('Authorization', `Bearer ${o1AdminToken}`)
        .send({
          name: 'Day3 Temp Cashier',
          email: 'temp-day3@ckx-amd-01.cloudkitchenx.local',
          password: 'TempPassword@123',
          role: 'CASHIER',
          preferredLocale: 'gu',
        });
      expect(createRes.status).toBe(201);
      const newStaffId = createRes.body.data.id as string;
      cleanupIds.staff.push(newStaffId);

      // Outlet 2 admin cannot update or delete Outlet 1 staff
      expect(
        (
          await request(app)
            .patch(`/api/v1/staff/${newStaffId}`)
            .set('Authorization', `Bearer ${o2AdminToken}`)
            .send({ role: 'OUTLET_ADMIN' })
        ).status
      ).toBe(404);

      // Outlet 1 admin updates and deletes
      const patchRes = await request(app)
        .patch(`/api/v1/staff/${newStaffId}`)
        .set('Authorization', `Bearer ${o1AdminToken}`)
        .send({ role: 'KITCHEN_STAFF' });
      expect(patchRes.status).toBe(200);
      expect(patchRes.body.data.role).toBe('KITCHEN_STAFF');

      const delRes = await request(app)
        .delete(`/api/v1/staff/${newStaffId}`)
        .set('Authorization', `Bearer ${o1AdminToken}`);
      expect(delRes.status).toBe(200);
    });

    it('supports Inventory CRUD, lowStockOnly filtering, RBAC, and tenant isolation', async () => {
      // Cashier cannot read inventory
      const cashierInv = await request(app)
        .get('/api/v1/inventory')
        .set('Authorization', `Bearer ${o1CashierToken}`);
      expect(cashierInv.status).toBe(403);

      // Manager creates a low-stock item
      const createRes = await request(app)
        .post('/api/v1/inventory')
        .set('Accept-Language', 'gu')
        .set('Authorization', `Bearer ${o1ManagerToken}`)
        .send({
          sku: 'INV-DAY3-OIL',
          unit: 'LITER',
          stockQty: 2.5,
          reorderLevel: 5,
          nameI18n: { en: 'Cold Pressed Groundnut Oil', hi: 'मूंगफली का तेल', gu: 'સીંગતેલ' },
        });
      expect(createRes.status).toBe(201);
      expect(createRes.body.data.name).toBe('સીંગતેલ');
      expect(createRes.body.data.isLowStock).toBe(true);
      const invId = createRes.body.data.id as string;
      cleanupIds.inventory.push(invId);

      // lowStockOnly=true returns only items at or below reorderLevel
      const lowStockRes = await request(app)
        .get('/api/v1/inventory?lowStockOnly=true')
        .set('Authorization', `Bearer ${o1ChefToken}`);
      expect(lowStockRes.status).toBe(200);
      expect(lowStockRes.body.data.every((i: { isLowStock: boolean }) => i.isLowStock)).toBe(true);
      expect(lowStockRes.body.data.some((i: { id: string }) => i.id === invId)).toBe(true);

      // Outlet 2 cannot see or delete Outlet 1's inventory item
      expect(
        (
          await request(app)
            .get(`/api/v1/inventory/${invId}`)
            .set('Authorization', `Bearer ${o2AdminToken}`)
        ).status
      ).toBe(404);

      const delRes = await request(app)
        .delete(`/api/v1/inventory/${invId}`)
        .set('Authorization', `Bearer ${o1ManagerToken}`);
      expect(delRes.status).toBe(200);
    });
  });
});
