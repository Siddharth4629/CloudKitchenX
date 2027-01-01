import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import vm from 'node:vm';
import bcrypt from 'bcryptjs';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../src/app';
import { parseEnv } from '../src/config/env';
import { connectDatabase, disconnectDatabase } from '../src/db/connection';
import en from '../src/i18n/locales/en.json';
import gu from '../src/i18n/locales/gu.json';
import hi from '../src/i18n/locales/hi.json';
import { MenuItemModel, OrderModel, OutletModel, UserModel } from '../src/models';

describe('Phase 2: Ease of Use', () => {
  const app = createApp();
  let outlet1Id = '';
  let outlet2Id = '';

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
  });

  afterAll(async () => {
    await disconnectDatabase();
  });

  describe('1. Demo Mode Environment Flag', () => {
    const validAccess = 'prod-access-secret-9f8e7d6c5b4a3210-strong-key';
    const validRefresh = 'prod-refresh-secret-1a2b3c4d5e6f7890-strong-key';

    it('defaults DEMO_MODE to false and forces it off in production', () => {
      const devDefault = parseEnv({
        NODE_ENV: 'development',
        MONGODB_URI: 'mongodb://127.0.0.1:27017/cloudkitchenx',
      });
      expect(devDefault.DEMO_MODE).toBe(false);

      const devEnabled = parseEnv({
        NODE_ENV: 'development',
        MONGODB_URI: 'mongodb://127.0.0.1:27017/cloudkitchenx',
        DEMO_MODE: 'true',
      });
      expect(devEnabled.DEMO_MODE).toBe(true);

      const prodForcedOff = parseEnv({
        NODE_ENV: 'production',
        MONGODB_URI: 'mongodb://127.0.0.1:27017/cloudkitchenx',
        JWT_ACCESS_SECRET: validAccess,
        JWT_REFRESH_SECRET: validRefresh,
        DEMO_MODE: 'true',
      });
      expect(prodForcedOff.DEMO_MODE).toBe(false);
    });

    it('exposes demoMode via GET /api/v1/auth/config and forces false when NODE_ENV=production', async () => {
      const prevDemo = process.env.DEMO_MODE;
      const prevNodeEnv = process.env.NODE_ENV;

      try {
        delete process.env.DEMO_MODE;
        process.env.NODE_ENV = 'test';
        const defaultRes = await request(app).get('/api/v1/auth/config');
        expect(defaultRes.status).toBe(200);
        expect(defaultRes.body.data.demoMode).toBe(false);

        process.env.DEMO_MODE = 'true';
        const enabledRes = await request(app).get('/api/v1/auth/config');
        expect(enabledRes.status).toBe(200);
        expect(enabledRes.body.data.demoMode).toBe(true);

        process.env.NODE_ENV = 'production';
        const prodRes = await request(app).get('/api/v1/auth/config');
        expect(prodRes.status).toBe(200);
        expect(prodRes.body.data.demoMode).toBe(false);
      } finally {
        if (prevDemo === undefined) {
          delete process.env.DEMO_MODE;
        } else {
          process.env.DEMO_MODE = prevDemo;
        }
        if (prevNodeEnv === undefined) {
          delete process.env.NODE_ENV;
        } else {
          process.env.NODE_ENV = prevNodeEnv;
        }
      }
    });
  });

  describe('2. Optional-Outlet Login Flow', () => {
    it('logs in with email and password alone when the email belongs to one outlet', async () => {
      const res = await request(app).post('/api/v1/auth/login').send({
        email: 'cashier@ckx-amd-01.cloudkitchenx.local',
        password: 'CloudKitchen@123',
      });

      expect(res.status).toBe(200);
      expect(res.body.data.outlet.code).toBe('CKX-AMD-01');
      expect(res.body.data.user.role).toBe('CASHIER');
      expect(typeof res.body.data.accessToken).toBe('string');
    });

    it('returns localized 400 OUTLET_REQUIRED when the same email exists in two outlets, and succeeds when outletCode is provided', async () => {
      const sharedEmail = 'shared-shift-staff@cloudkitchenx.local';
      const passwordHash = await bcrypt.hash('CloudKitchen@123', 10);

      const created = await UserModel.insertMany([
        {
          outletId: outlet1Id,
          name: 'Shared Staff One',
          email: sharedEmail,
          passwordHash,
          role: 'KITCHEN_STAFF',
          preferredLocale: 'en',
          isActive: true,
        },
        {
          outletId: outlet2Id,
          name: 'Shared Staff Two',
          email: sharedEmail,
          passwordHash,
          role: 'CASHIER',
          preferredLocale: 'hi',
          isActive: true,
        },
      ]);

      try {
        const locales = [
          { lang: 'en', expected: en['error.outletRequired'] },
          { lang: 'hi', expected: hi['error.outletRequired'] },
          { lang: 'gu', expected: gu['error.outletRequired'] },
        ] as const;

        for (const { lang, expected } of locales) {
          const res = await request(app)
            .post('/api/v1/auth/login')
            .set('Accept-Language', lang)
            .send({
              email: sharedEmail,
              password: 'CloudKitchen@123',
            });

          expect(res.status).toBe(400);
          expect(res.body.error.code).toBe('OUTLET_REQUIRED');
          expect(res.body.error.message).toBe(expected);
        }

        const withOutletRes = await request(app).post('/api/v1/auth/login').send({
          outletCode: 'CKX-MUM-05',
          email: sharedEmail,
          password: 'CloudKitchen@123',
        });

        expect(withOutletRes.status).toBe(200);
        expect(withOutletRes.body.data.outlet.code).toBe('CKX-MUM-05');
        expect(withOutletRes.body.data.user.role).toBe('CASHIER');
      } finally {
        await UserModel.deleteMany({ _id: { $in: created.map((u) => u._id) } });
      }
    });
  });

  describe('3. Staff UI Hygiene, Role Homes, and 3-Language Parity', () => {
    it('removes Verify Isolation and Swagger/API links from staff screens and includes role-based views', () => {
      const html = readFileSync(resolve(process.cwd(), 'public/index.html'), 'utf8');

      // Technical developer controls removed from staff UI
      expect(html).not.toContain('testIsolationBtn');
      expect(html).not.toContain('isolationResult');
      expect(html).not.toContain('href="/docs"');

      // Customer sign-up form does not require picking a restaurant
      expect(html).not.toContain('customerOutletSelect');
      expect(html).toContain('customerSwitchOutletSelect');

      // Demo mode box is hidden by default until /auth/config enables it
      expect(html).toContain('id="demoModeBox" class="demo-box hidden"');

      // Role-based home tabs and 4-column kitchen board
      expect(html).toContain('id="tab-overview"');
      expect(html).toContain('id="tab-new-order"');
      expect(html).toContain('id="tab-kitchen-board"');
      expect(html).toContain('id="colPending"');
      expect(html).toContain('id="colConfirmed"');
      expect(html).toContain('id="colPreparing"');
      expect(html).toContain('id="colReady"');
      expect(html).toContain('id="soundToggleBtn"');
    });

    it('provides complete English, Hindi, and Gujarati UI strings and correct role home defaults', () => {
      const source = readFileSync(resolve(process.cwd(), 'public/app.js'), 'utf8');

      // Extract UI_STRINGS and ROLE_DEFAULT_HOME declarations to verify parity directly
      const uiStringsMatch = source.match(/const UI_STRINGS = (\{[\s\S]*?\n\});/);
      const roleHomeMatch = source.match(/const ROLE_DEFAULT_HOME = (\{[\s\S]*?\});/);

      expect(uiStringsMatch).not.toBeNull();
      expect(roleHomeMatch).not.toBeNull();

      const sandbox = vm.createContext({});
      const uiStrings = vm.runInContext(`(${uiStringsMatch![1]})`, sandbox) as Record<
        string,
        Record<string, string>
      >;
      const roleHome = vm.runInContext(`(${roleHomeMatch![1]})`, sandbox) as Record<string, string>;

      const enKeys = Object.keys(uiStrings.en).sort();
      const hiKeys = Object.keys(uiStrings.hi).sort();
      const guKeys = Object.keys(uiStrings.gu).sort();

      expect(enKeys.length).toBeGreaterThan(100);
      expect(hiKeys).toEqual(enKeys);
      expect(guKeys).toEqual(enKeys);

      for (const locale of ['en', 'hi', 'gu'] as const) {
        for (const key of enKeys) {
          expect(
            typeof uiStrings[locale][key] === 'string' && uiStrings[locale][key].trim().length > 0,
            `${locale}.${key} must be a non-empty string`
          ).toBe(true);
        }
      }

      expect(roleHome).toEqual({
        CASHIER: 'new-order',
        CUSTOMER: 'restaurants',
        KITCHEN_STAFF: 'kitchen-board',
        KITCHEN_MANAGER: 'overview',
        OUTLET_ADMIN: 'overview',
      });
    });
  });

  describe('4. Customer Sign-Up & Least-Privilege Isolation', () => {
    it('creates a CUSTOMER account without requiring outletCode, blocks role escalation, allows customer outlet switching, and restricts staff from switching', async () => {
      // Attempted role escalation is rejected by strict validation
      const escalationRes = await request(app).post('/api/v1/auth/customer-signup').send({
        name: 'Sneaky Escalator',
        email: 'escalate@example.com',
        password: 'Customer@123',
        role: 'OUTLET_ADMIN',
      });
      expect(escalationRes.status).toBe(400);

      // Valid customer signup succeeds WITHOUT outletCode, with role fixed to CUSTOMER
      const signUpRes = await request(app)
        .post('/api/v1/auth/customer-signup')
        .set('Accept-Language', 'hi')
        .send({
          name: 'Priya Customer',
          email: 'priya.customer@example.com',
          password: 'Customer@123',
          preferredLocale: 'hi',
        });

      expect(signUpRes.status).toBe(201);
      expect(signUpRes.body.message).toBe(hi['auth.customerRegistered']);
      expect(signUpRes.body.data.user.role).toBe('CUSTOMER');
      expect(signUpRes.body.data.outlet.code).toBe('CKX-AMD-01');

      const customerToken = signUpRes.body.data.accessToken as string;
      const customerId = signUpRes.body.data.user.id as string;
      let createdOrderId = '';

      try {
        // Staff cannot call /auth/switch-outlet (strict tenant lock preserved)
        const adminLogin = await request(app).post('/api/v1/auth/login').send({
          outletCode: 'CKX-AMD-01',
          email: 'admin@ckx-amd-01.cloudkitchenx.local',
          password: 'CloudKitchen@123',
        });
        expect(adminLogin.status).toBe(200);
        const staffSwitchRes = await request(app)
          .post('/api/v1/auth/switch-outlet')
          .set('Authorization', `Bearer ${adminLogin.body.data.accessToken as string}`)
          .send({ outletCode: 'CKX-MUM-05' });
        expect(staffSwitchRes.status).toBe(403);

        // Customer can switch browsing restaurant after signing in
        const switchRes = await request(app)
          .post('/api/v1/auth/switch-outlet')
          .set('Authorization', `Bearer ${customerToken}`)
          .send({ outletCode: 'CKX-MUM-05' });
        expect(switchRes.status).toBe(200);
        expect(switchRes.body.data.outlet.code).toBe('CKX-MUM-05');

        const switchedMe = await request(app)
          .get('/api/v1/auth/me')
          .set('Authorization', `Bearer ${switchRes.body.data.accessToken as string}`);
        expect(switchedMe.status).toBe(200);
        expect(switchedMe.body.data.outlet.code).toBe('CKX-MUM-05');

        // Customer cannot access staff, inventory, or menu management
        const staffRes = await request(app)
          .get('/api/v1/staff')
          .set('Authorization', `Bearer ${customerToken}`);
        expect(staffRes.status).toBe(403);

        const invRes = await request(app)
          .get('/api/v1/inventory')
          .set('Authorization', `Bearer ${customerToken}`);
        expect(invRes.status).toBe(403);

        // Customer can read menu and place an order (channel forced to DIRECT)
        const menuRes = await request(app)
          .get('/api/v1/menu-items')
          .set('Authorization', `Bearer ${customerToken}`);
        expect(menuRes.status).toBe(200);

        const availableItem = await MenuItemModel.findOne({
          outletId: outlet1Id,
          isAvailable: true,
        }).exec();
        expect(availableItem).not.toBeNull();

        const orderRes = await request(app)
          .post('/api/v1/orders')
          .set('Authorization', `Bearer ${customerToken}`)
          .send({
            channel: 'ZOMATO',
            customerName: 'Priya Customer',
            items: [{ menuItemId: availableItem!._id.toString(), quantity: 1 }],
          });
        expect(orderRes.status).toBe(201);
        expect(orderRes.body.data.channel).toBe('DIRECT');
        createdOrderId = orderRes.body.data.id as string;

        // Customer cannot update order status
        const patchRes = await request(app)
          .patch(`/api/v1/orders/${createdOrderId}/status`)
          .set('Authorization', `Bearer ${customerToken}`)
          .send({ status: 'CONFIRMED' });
        expect(patchRes.status).toBe(403);

        // Customer ONLY sees their own orders, never seeded/other orders in the same outlet
        const listRes = await request(app)
          .get('/api/v1/orders')
          .set('Authorization', `Bearer ${customerToken}`);
        expect(listRes.status).toBe(200);
        expect(listRes.body.data.length).toBe(1);
        expect(listRes.body.data[0].id).toBe(createdOrderId);

        const otherOrder = await OrderModel.findOne({
          outletId: outlet1Id,
          createdById: { $ne: customerId },
        }).exec();
        if (otherOrder) {
          const otherOrderRes = await request(app)
            .get(`/api/v1/orders/${otherOrder._id.toString()}`)
            .set('Authorization', `Bearer ${customerToken}`);
          expect(otherOrderRes.status).toBe(404);
        }
      } finally {
        if (createdOrderId) {
          await OrderModel.deleteOne({ _id: createdOrderId });
        }
        await UserModel.deleteOne({ _id: customerId });
      }
    });
  });
});
