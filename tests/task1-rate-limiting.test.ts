import request from 'supertest';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../src/app';
import { parseTrustProxy } from '../src/config/env';
import { connectDatabase, disconnectDatabase } from '../src/db/connection';
import en from '../src/i18n/locales/en.json';
import gu from '../src/i18n/locales/gu.json';
import hi from '../src/i18n/locales/hi.json';
import { resetRateLimitStores } from '../src/middleware/rateLimit';
import { MenuItemModel, OrderModel, OutletModel, UserModel } from '../src/models';

const RATE_ENV_KEYS = [
  'TRUST_PROXY',
  'RATE_LIMIT_LOGIN_MAX',
  'RATE_LIMIT_LOGIN_IP_MAX',
  'RATE_LIMIT_SIGNUP_MAX',
  'RATE_LIMIT_REFRESH_MAX',
  'RATE_LIMIT_REGISTER_BRANCH_MAX',
  'RATE_LIMIT_SWITCH_OUTLET_MAX',
  'RATE_LIMIT_CUSTOMER_ORDER_MAX',
  'RATE_LIMIT_STAFF_ORDER_MAX',
] as const;

describe('Task 1: Rate Limiting & Trust Proxy', () => {
  const savedEnv: Record<string, string | undefined> = {};
  let outlet1Id = '';
  let availableItemId = '';

  beforeAll(async () => {
    await connectDatabase();

    for (const key of RATE_ENV_KEYS) {
      savedEnv[key] = process.env[key];
    }

    const outlet = await OutletModel.findOne({ code: 'CKX-AMD-01' }).exec();
    if (!outlet) {
      throw new Error('Seeded outlet CKX-AMD-01 is required.');
    }
    outlet1Id = outlet._id.toString();

    const item = await MenuItemModel.findOne({
      outletId: outlet._id,
      isAvailable: true,
    }).exec();
    if (!item) {
      throw new Error('Seeded available menu item is required.');
    }
    availableItemId = item._id.toString();
  });

  beforeEach(async () => {
    await resetRateLimitStores();
  });

  afterEach(async () => {
    for (const key of RATE_ENV_KEYS) {
      if (savedEnv[key] === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = savedEnv[key];
      }
    }
    await resetRateLimitStores();
  });

  afterAll(async () => {
    await disconnectDatabase();
  });

  describe('1. Trust Proxy Configuration', () => {
    it('parses TRUST_PROXY env values accurately', () => {
      expect(parseTrustProxy(undefined)).toBe(false);
      expect(parseTrustProxy('')).toBe(false);
      expect(parseTrustProxy('false')).toBe(false);
      expect(parseTrustProxy('0')).toBe(false);
      expect(parseTrustProxy('true')).toBe(true);
      expect(parseTrustProxy('1')).toBe(1);
      expect(parseTrustProxy('2')).toBe(2);
      expect(parseTrustProxy('loopback')).toBe('loopback');
    });

    it('uses X-Forwarded-For when TRUST_PROXY=1 and ignores spoofed headers when TRUST_PROXY=false', async () => {
      process.env.RATE_LIMIT_LOGIN_MAX = '2';

      // TRUST_PROXY=1 -> distinct forwarded IPs get independent buckets
      process.env.TRUST_PROXY = '1';
      const proxiedApp = createApp();
      const targetEmail = 'proxy-check@example.com';

      for (let i = 0; i < 2; i += 1) {
        const res = await request(proxiedApp)
          .post('/api/v1/auth/login')
          .set('X-Forwarded-For', '203.0.113.10')
          .send({ email: targetEmail, password: 'WrongPassword1!' });
        expect(res.status).toBe(401);
      }

      const blockedIp1 = await request(proxiedApp)
        .post('/api/v1/auth/login')
        .set('X-Forwarded-For', '203.0.113.10')
        .send({ email: targetEmail, password: 'WrongPassword1!' });
      expect(blockedIp1.status).toBe(429);

      const allowedIp2 = await request(proxiedApp)
        .post('/api/v1/auth/login')
        .set('X-Forwarded-For', '203.0.113.11')
        .send({ email: targetEmail, password: 'WrongPassword1!' });
      expect(allowedIp2.status).toBe(401);

      // TRUST_PROXY=false -> spoofed X-Forwarded-For cannot bypass the bucket
      await resetRateLimitStores();
      process.env.TRUST_PROXY = 'false';
      const directApp = createApp();

      for (let i = 0; i < 2; i += 1) {
        const res = await request(directApp)
          .post('/api/v1/auth/login')
          .set('X-Forwarded-For', `198.51.100.${i + 1}`)
          .send({ email: targetEmail, password: 'WrongPassword1!' });
        expect(res.status).toBe(401);
      }

      const blockedSpoof = await request(directApp)
        .post('/api/v1/auth/login')
        .set('X-Forwarded-For', '198.51.100.99')
        .send({ email: targetEmail, password: 'WrongPassword1!' });
      expect(blockedSpoof.status).toBe(429);
    });
  });

  describe('2. Login Rate Limiting (IP + Email) & Translated 429 Format', () => {
    it('limits login by IP + email without blocking other emails, and returns translated 429 error envelopes in en, hi, and gu', async () => {
      process.env.RATE_LIMIT_LOGIN_MAX = '2';
      process.env.RATE_LIMIT_LOGIN_IP_MAX = '20';
      const app = createApp();

      for (let i = 0; i < 2; i += 1) {
        const res = await request(app).post('/api/v1/auth/login').send({
          email: 'target-user@example.com',
          password: 'WrongPassword1!',
        });
        expect(res.status).toBe(401);
      }

      // 3rd attempt for same IP+email hits 429 in en, hi, and gu
      const locales = [
        { lang: 'en', expected: en['error.rateLimitExceeded'] },
        { lang: 'hi', expected: hi['error.rateLimitExceeded'] },
        { lang: 'gu', expected: gu['error.rateLimitExceeded'] },
      ] as const;

      for (const { lang, expected } of locales) {
        const res = await request(app)
          .post('/api/v1/auth/login')
          .set('Accept-Language', lang)
          .send({
            email: 'TARGET-USER@example.com',
            password: 'WrongPassword1!',
          });

        expect(res.status).toBe(429);
        expect(res.body.success).toBe(false);
        expect(res.body.error.code).toBe('RATE_LIMIT_EXCEEDED');
        expect(res.body.error.message).toBe(expected);
        expect(res.body.error.locale).toBe(lang);
        expect(typeof res.body.error.requestId).toBe('string');
      }

      // Different email from same IP is NOT blocked by target-user's email bucket
      const otherEmailRes = await request(app).post('/api/v1/auth/login').send({
        email: 'cashier@ckx-amd-01.cloudkitchenx.local',
        password: 'CloudKitchen@123',
      });
      expect(otherEmailRes.status).toBe(200);
    });

    it('enforces secondary IP-wide login cap across distinct emails', async () => {
      process.env.RATE_LIMIT_LOGIN_MAX = '10';
      process.env.RATE_LIMIT_LOGIN_IP_MAX = '3';
      const app = createApp();

      for (let i = 0; i < 3; i += 1) {
        const res = await request(app).post('/api/v1/auth/login').send({
          email: `spray-${i}@example.com`,
          password: 'WrongPassword1!',
        });
        expect(res.status).toBe(401);
      }

      const blocked = await request(app).post('/api/v1/auth/login').send({
        email: 'spray-99@example.com',
        password: 'WrongPassword1!',
      });
      expect(blocked.status).toBe(429);
      expect(blocked.body.error.code).toBe('RATE_LIMIT_EXCEEDED');
    });
  });

  describe('3. Auth Endpoints (customer-signup, refresh, register-branch, switch-outlet)', () => {
    it('rate limits customer-signup, refresh, register-branch, and switch-outlet', async () => {
      process.env.RATE_LIMIT_SIGNUP_MAX = '2';
      process.env.RATE_LIMIT_REFRESH_MAX = '2';
      process.env.RATE_LIMIT_REGISTER_BRANCH_MAX = '2';
      process.env.RATE_LIMIT_SWITCH_OUTLET_MAX = '2';
      const app = createApp();

      const createdCustomerIds: string[] = [];

      try {
        // 1) customer-signup (2 allowed, 3rd -> 429)
        let customerToken = '';
        let customerRefresh = '';
        for (let i = 0; i < 2; i += 1) {
          const res = await request(app).post('/api/v1/auth/customer-signup').send({
            name: `RL Customer ${i}`,
            email: `rl-cust-${i}@example.com`,
            password: 'Customer@123',
          });
          expect(res.status).toBe(201);
          createdCustomerIds.push(res.body.data.user.id as string);
          if (i === 0) {
            customerToken = res.body.data.accessToken as string;
            customerRefresh = res.body.data.refreshToken as string;
          }
        }
        const signupBlocked = await request(app).post('/api/v1/auth/customer-signup').send({
          name: 'RL Customer 3',
          email: 'rl-cust-3@example.com',
          password: 'Customer@123',
        });
        expect(signupBlocked.status).toBe(429);
        expect(signupBlocked.body.error.code).toBe('RATE_LIMIT_EXCEEDED');

        // 2) refresh (2 allowed, 3rd -> 429)
        for (let i = 0; i < 2; i += 1) {
          const res = await request(app)
            .post('/api/v1/auth/refresh')
            .send({ refreshToken: customerRefresh });
          expect(res.status).toBe(200);
        }
        const refreshBlocked = await request(app)
          .post('/api/v1/auth/refresh')
          .send({ refreshToken: customerRefresh });
        expect(refreshBlocked.status).toBe(429);
        expect(refreshBlocked.body.error.code).toBe('RATE_LIMIT_EXCEEDED');

        // 3) register-branch (2 allowed, 3rd -> 429)
        for (let i = 0; i < 2; i += 1) {
          const res = await request(app).post('/api/v1/auth/register-branch').send({});
          expect([400, 403]).toContain(res.status);
        }
        const branchBlocked = await request(app).post('/api/v1/auth/register-branch').send({});
        expect(branchBlocked.status).toBe(429);
        expect(branchBlocked.body.error.code).toBe('RATE_LIMIT_EXCEEDED');

        // 4) switch-outlet (2 allowed per customer, 3rd -> 429)
        const targets = ['CKX-MUM-05', 'CKX-AMD-01'];
        for (const code of targets) {
          const res = await request(app)
            .post('/api/v1/auth/switch-outlet')
            .set('Authorization', `Bearer ${customerToken}`)
            .send({ outletCode: code });
          expect(res.status).toBe(200);
        }
        const switchBlocked = await request(app)
          .post('/api/v1/auth/switch-outlet')
          .set('Authorization', `Bearer ${customerToken}`)
          .send({ outletCode: 'CKX-MUM-05' });
        expect(switchBlocked.status).toBe(429);
        expect(switchBlocked.body.error.code).toBe('RATE_LIMIT_EXCEEDED');
      } finally {
        if (createdCustomerIds.length > 0) {
          await UserModel.deleteMany({ _id: { $in: createdCustomerIds } });
        }
      }
    });
  });

  describe('4. Order Creation Rate Limiting (Per User, High Staff Headroom)', () => {
    it('throttles customer order creation while allowing busy cashier staff to place orders smoothly', async () => {
      process.env.RATE_LIMIT_CUSTOMER_ORDER_MAX = '2';
      process.env.RATE_LIMIT_STAFF_ORDER_MAX = '10';
      const app = createApp();

      const createdOrderIds: string[] = [];
      let customerId = '';

      try {
        const custSignup = await request(app).post('/api/v1/auth/customer-signup').send({
          outletCode: 'CKX-AMD-01',
          name: 'Order Cap Customer',
          email: 'order-cap-customer@example.com',
          password: 'Customer@123',
        });
        expect(custSignup.status).toBe(201);
        customerId = custSignup.body.data.user.id as string;
        const customerToken = custSignup.body.data.accessToken as string;

        const cashierLogin = await request(app).post('/api/v1/auth/login').send({
          outletCode: 'CKX-AMD-01',
          email: 'cashier@ckx-amd-01.cloudkitchenx.local',
          password: 'CloudKitchen@123',
        });
        expect(cashierLogin.status).toBe(200);
        const cashierToken = cashierLogin.body.data.accessToken as string;

        // Customer places 2 orders -> 3rd is throttled (429)
        for (let i = 0; i < 2; i += 1) {
          const res = await request(app)
            .post('/api/v1/orders')
            .set('Authorization', `Bearer ${customerToken}`)
            .send({
              customerName: 'Order Cap Customer',
              items: [{ menuItemId: availableItemId, quantity: 1 }],
            });
          expect(res.status).toBe(201);
          createdOrderIds.push(res.body.data.id as string);
        }

        const custBlocked = await request(app)
          .post('/api/v1/orders')
          .set('Authorization', `Bearer ${customerToken}`)
          .set('Accept-Language', 'gu')
          .send({
            customerName: 'Order Cap Customer',
            items: [{ menuItemId: availableItemId, quantity: 1 }],
          });
        expect(custBlocked.status).toBe(429);
        expect(custBlocked.body.error.code).toBe('RATE_LIMIT_EXCEEDED');
        expect(custBlocked.body.error.message).toBe(gu['error.rateLimitExceeded']);

        // Cashier places 5 rapid orders -> all 5 succeed (separate user bucket + high staff limit)
        for (let i = 0; i < 5; i += 1) {
          const res = await request(app)
            .post('/api/v1/orders')
            .set('Authorization', `Bearer ${cashierToken}`)
            .send({
              channel: 'DIRECT',
              customerName: `Walk-in Guest ${i}`,
              items: [{ menuItemId: availableItemId, quantity: 1 }],
            });
          expect(res.status).toBe(201);
          createdOrderIds.push(res.body.data.id as string);
        }
      } finally {
        if (createdOrderIds.length > 0) {
          await OrderModel.deleteMany({ _id: { $in: createdOrderIds }, outletId: outlet1Id });
        }
        if (customerId) {
          await UserModel.deleteOne({ _id: customerId });
        }
      }
    });
  });
});
