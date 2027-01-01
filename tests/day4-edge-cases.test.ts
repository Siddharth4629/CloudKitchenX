import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import YAML from 'yaml';
import { createApp } from '../src/app';
import { connectDatabase, disconnectDatabase } from '../src/db/connection';
import { openApiSpec } from '../src/docs/openapi';
import en from '../src/i18n/locales/en.json';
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

describe('Day 4 Final Audit: Edge Cases, Cross-Tenant Mutations, Pagination & Artifact Parity', () => {
  const app = createApp();

  const cleanup = {
    categories: [] as string[],
    menuItems: [] as string[],
    orders: [] as string[],
  };

  let outlet1Id = '';
  let outlet2Id = '';
  let o1AdminToken = '';
  let o2AdminToken = '';
  let o1SeedCategoryId = '';
  let o2SeedCategoryId = '';
  let o2SeedItemId = '';
  let o2SeedInvId = '';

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

    const login = async (code: string) => {
      const res = await request(app).post('/api/v1/auth/login').send({
        outletCode: code,
        email: `admin@${code.toLowerCase()}.cloudkitchenx.local`,
        password: 'CloudKitchen@123',
      });
      expect(res.status).toBe(200);
      return res.body.data.accessToken as string;
    };

    o1AdminToken = await login('CKX-AMD-01');
    o2AdminToken = await login('CKX-MUM-05');

    const [o1Cat, o2Cat, o2Item, o2Inv] = await Promise.all([
      MenuCategoryModel.findOne({ outletId: outlet1._id, slug: 'signature-bowls' }).exec(),
      MenuCategoryModel.findOne({ outletId: outlet2._id, slug: 'signature-bowls' }).exec(),
      MenuItemModel.findOne({ outletId: outlet2._id, sku: 'BOWL-PNR-01' }).exec(),
      InventoryItemModel.findOne({ outletId: outlet2._id, sku: 'INV-PANEER-01' }).exec(),
    ]);

    o1SeedCategoryId = o1Cat!._id.toString();
    o2SeedCategoryId = o2Cat!._id.toString();
    o2SeedItemId = o2Item!._id.toString();
    o2SeedInvId = o2Inv!._id.toString();
  });

  afterAll(async () => {
    await Promise.all([
      cleanup.orders.length > 0
        ? OrderModel.deleteMany({ _id: { $in: cleanup.orders } })
        : Promise.resolve(),
      cleanup.menuItems.length > 0
        ? MenuItemModel.deleteMany({ _id: { $in: cleanup.menuItems } })
        : Promise.resolve(),
      cleanup.categories.length > 0
        ? MenuCategoryModel.deleteMany({ _id: { $in: cleanup.categories } })
        : Promise.resolve(),
    ]);
    await disconnectDatabase();
  });

  it('blocks forged outletId passed inside JSON request bodies with 403 TENANT_MISMATCH', async () => {
    const res = await request(app)
      .post('/api/v1/categories')
      .set('Accept-Language', 'gu')
      .set('Authorization', `Bearer ${o1AdminToken}`)
      .send({
        outletId: outlet2Id,
        slug: 'forged-body-tenant',
        nameI18n: { en: 'Forged', hi: 'नकली', gu: 'નકલી' },
      });

    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe('TENANT_MISMATCH');
    expect(res.body.error.message).toBe(gu['error.tenantMismatch']);
  });

  it('blocks cross-tenant PATCH and DELETE across categories, menu items, and inventory without mutating Outlet 2 data', async () => {
    const patchCat = await request(app)
      .patch(`/api/v1/categories/${o2SeedCategoryId}`)
      .set('Authorization', `Bearer ${o1AdminToken}`)
      .send({ sortOrder: 999 });
    expect(patchCat.status).toBe(404);

    const patchItem = await request(app)
      .patch(`/api/v1/menu-items/${o2SeedItemId}`)
      .set('Authorization', `Bearer ${o1AdminToken}`)
      .send({ pricePaise: 1 });
    expect(patchItem.status).toBe(404);

    const delItem = await request(app)
      .delete(`/api/v1/menu-items/${o2SeedItemId}`)
      .set('Authorization', `Bearer ${o1AdminToken}`);
    expect(delItem.status).toBe(404);

    const patchInv = await request(app)
      .patch(`/api/v1/inventory/${o2SeedInvId}`)
      .set('Authorization', `Bearer ${o1AdminToken}`)
      .send({ stockQty: 0 });
    expect(patchInv.status).toBe(404);

    // Verify Outlet 2's records remain completely untouched
    const verifyItem = await request(app)
      .get(`/api/v1/menu-items/${o2SeedItemId}`)
      .set('Authorization', `Bearer ${o2AdminToken}`);
    expect(verifyItem.status).toBe(200);
    expect(verifyItem.body.data.pricePaise).toBe(24900);

    const verifyInv = await request(app)
      .get(`/api/v1/inventory/${o2SeedInvId}`)
      .set('Authorization', `Bearer ${o2AdminToken}`);
    expect(verifyInv.status).toBe(200);
    expect(verifyInv.body.data.stockQty).toBe(25);
  });

  it('enforces per-outlet unique keys (409 in same outlet, 201 in another outlet)', async () => {
    const slug = 'day4-shared-slug';
    const payload = {
      slug,
      nameI18n: { en: 'Combos', hi: 'कॉम्बो', gu: 'કોમ્બો' },
    };

    const first = await request(app)
      .post('/api/v1/categories')
      .set('Authorization', `Bearer ${o1AdminToken}`)
      .send(payload);
    expect(first.status).toBe(201);
    cleanup.categories.push(first.body.data.id as string);

    // Duplicate in SAME outlet -> 409 CONFLICT localized in Hindi
    const dupSame = await request(app)
      .post('/api/v1/categories')
      .set('Accept-Language', 'hi')
      .set('Authorization', `Bearer ${o1AdminToken}`)
      .send(payload);
    expect(dupSame.status).toBe(409);
    expect(dupSame.body.error.code).toBe('CONFLICT');
    expect(dupSame.body.error.message).toBe(hi['error.conflict']);

    // Same slug in DIFFERENT outlet -> 201 CREATED
    const sameInOtherOutlet = await request(app)
      .post('/api/v1/categories')
      .set('Authorization', `Bearer ${o2AdminToken}`)
      .send(payload);
    expect(sameInOtherOutlet.status).toBe(201);
    expect(sameInOtherOutlet.body.data.outletId).toBe(outlet2Id);
    cleanup.categories.push(sameInOtherOutlet.body.data.id as string);
  });

  it('rejects ordering an unavailable menu item with localized 400 MENU_ITEM_UNAVAILABLE', async () => {
    const createdItem = await request(app)
      .post('/api/v1/menu-items')
      .set('Authorization', `Bearer ${o1AdminToken}`)
      .send({
        categoryId: o1SeedCategoryId,
        sku: 'DAY4-SOLDOUT-01',
        pricePaise: 19900,
        isAvailable: false,
        nameI18n: { en: 'Seasonal Mango Lassi', hi: 'मैंगो लस्सी', gu: 'મેંગો લસ્સી' },
      });
    expect(createdItem.status).toBe(201);
    const soldOutId = createdItem.body.data.id as string;
    cleanup.menuItems.push(soldOutId);

    const orderRes = await request(app)
      .post('/api/v1/orders')
      .set('Accept-Language', 'gu')
      .set('Authorization', `Bearer ${o1AdminToken}`)
      .send({
        customerName: 'Neha Desai',
        items: [{ menuItemId: soldOutId, quantity: 1 }],
      });

    expect(orderRes.status).toBe(400);
    expect(orderRes.body.error.code).toBe('MENU_ITEM_UNAVAILABLE');
    expect(orderRes.body.error.message).toContain('DAY4-SOLDOUT-01');
  });

  it('validates pagination boundaries and returns empty list for out-of-range pages', async () => {
    const badPage = await request(app)
      .get('/api/v1/menu-items?page=0&limit=500')
      .set('Accept-Language', 'en')
      .set('Authorization', `Bearer ${o1AdminToken}`);
    expect(badPage.status).toBe(400);
    expect(badPage.body.error.code).toBe('VALIDATION_ERROR');
    expect(badPage.body.error.message).toBe(en['error.validationFailed']);

    const beyondLast = await request(app)
      .get('/api/v1/menu-items?page=99&limit=10')
      .set('Authorization', `Bearer ${o1AdminToken}`);
    expect(beyondLast.status).toBe(200);
    expect(beyondLast.body.data).toEqual([]);
    expect(beyondLast.body.meta).toMatchObject({
      page: 99,
      hasNext: false,
      hasPrev: true,
    });
  });

  it('registers a brand-new branch when ALLOW_PUBLIC_BRANCH_REGISTRATION=true and blocks cross-branch access', async () => {
    const prevFlag = process.env.ALLOW_PUBLIC_BRANCH_REGISTRATION;
    process.env.ALLOW_PUBLIC_BRANCH_REGISTRATION = 'true';
    let newBranchId = '';

    try {
      const regRes = await request(app)
        .post('/api/v1/auth/register-branch')
        .set('Accept-Language', 'gu')
        .send({
          code: 'CKX-RJT-99',
          name: 'CloudKitchenX Rajkot Test',
          city: 'Rajkot',
          state: 'Gujarat',
          address: '150 Feet Ring Road, Rajkot 360005',
          phone: '+91-281-4001-0199',
          defaultLocale: 'gu',
          adminName: 'Rajkot Test Admin',
          adminEmail: 'admin@ckx-rjt-99.cloudkitchenx.local',
          adminPassword: 'CloudKitchen@123',
        });

      expect(regRes.status).toBe(201);
      expect(regRes.body.data.outlet.code).toBe('CKX-RJT-99');
      expect(regRes.body.data.user.role).toBe('OUTLET_ADMIN');
      const newBranchToken = regRes.body.data.accessToken as string;
      newBranchId = regRes.body.data.outlet.id as string;

      // New branch must see zero categories/items from the other 12 outlets
      const catsRes = await request(app)
        .get('/api/v1/categories')
        .set('Authorization', `Bearer ${newBranchToken}`);
      expect(catsRes.status).toBe(200);
      expect(catsRes.body.data).toHaveLength(0);

      // New branch cannot read Outlet 2's menu item
      const foreignItem = await request(app)
        .get(`/api/v1/menu-items/${o2SeedItemId}`)
        .set('Authorization', `Bearer ${newBranchToken}`);
      expect(foreignItem.status).toBe(404);
    } finally {
      if (prevFlag === undefined) {
        delete process.env.ALLOW_PUBLIC_BRANCH_REGISTRATION;
      } else {
        process.env.ALLOW_PUBLIC_BRANCH_REGISTRATION = prevFlag;
      }
      if (newBranchId) {
        await UserModel.deleteMany({ outletId: newBranchId });
        await OutletModel.deleteOne({ _id: newBranchId });
      }
    }
  });

  it('confirms exported openapi.yaml and Postman collection exist and match current spec', () => {
    const openApiPath = resolve(process.cwd(), 'openapi.yaml');
    expect(existsSync(openApiPath)).toBe(true);
    const parsedYaml = YAML.parse(readFileSync(openApiPath, 'utf8'));
    expect(parsedYaml.openapi).toBe(openApiSpec.openapi);
    expect(Object.keys(parsedYaml.paths).sort()).toEqual(Object.keys(openApiSpec.paths).sort());

    const postmanPath = resolve(process.cwd(), 'postman', 'CloudKitchenX.postman_collection.json');
    expect(existsSync(postmanPath)).toBe(true);
    const postman = JSON.parse(readFileSync(postmanPath, 'utf8')) as {
      info: { name: string };
      item: unknown[];
    };
    expect(postman.info.name).toContain('CloudKitchenX');
    expect(postman.item.length).toBeGreaterThanOrEqual(7);
  });
});
