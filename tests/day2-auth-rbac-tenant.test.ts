import jwt from 'jsonwebtoken';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../src/app';
import { env } from '../src/config/env';
import { connectDatabase, disconnectDatabase } from '../src/db/connection';
import { createTenantContext } from '../src/db/tenantScope';
import en from '../src/i18n/locales/en.json';
import gu from '../src/i18n/locales/gu.json';
import hi from '../src/i18n/locales/hi.json';
import { OutletModel, UserModel } from '../src/models';

describe('Day 2: JWT Auth, RBAC Permissions & Strict Tenant Isolation', () => {
  const app = createApp();

  let outlet1Id = '';
  let outlet2Id = '';
  let outlet1AdminToken = '';
  let outlet1AdminRefresh = '';
  let outlet1CashierToken = '';
  let outlet1ChefToken = '';
  let outlet2AdminToken = '';
  let outlet2AdminUserId = '';

  beforeAll(async () => {
    await connectDatabase();

    const [outlet1, outlet2] = await Promise.all([
      OutletModel.findOne({ code: 'CKX-AMD-01' }).exec(),
      OutletModel.findOne({ code: 'CKX-MUM-05' }).exec(),
    ]);

    if (!outlet1 || !outlet2) {
      throw new Error('Seeded outlets CKX-AMD-01 and CKX-MUM-05 are required before running Day 2 tests.');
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
        refreshToken: string;
        user: { id: string; outletId: string; role: string };
      };
    };

    const o1Admin = await login('CKX-AMD-01', 'admin@ckx-amd-01.cloudkitchenx.local');
    outlet1AdminToken = o1Admin.accessToken;
    outlet1AdminRefresh = o1Admin.refreshToken;

    const o1Cashier = await login('CKX-AMD-01', 'cashier@ckx-amd-01.cloudkitchenx.local');
    outlet1CashierToken = o1Cashier.accessToken;

    const o1Chef = await login('CKX-AMD-01', 'chef@ckx-amd-01.cloudkitchenx.local');
    outlet1ChefToken = o1Chef.accessToken;

    const o2Admin = await login('CKX-MUM-05', 'admin@ckx-mum-05.cloudkitchenx.local');
    outlet2AdminToken = o2Admin.accessToken;
    outlet2AdminUserId = o2Admin.user.id;
  });

  afterAll(async () => {
    await disconnectDatabase();
  });

  describe('JWT Authentication & Localization', () => {
    it('logs in with valid outlet credentials and returns localized messages in en, hi, and gu', async () => {
      const cases = [
        { lang: 'en', expected: en['auth.loginSuccess'] },
        { lang: 'hi', expected: hi['auth.loginSuccess'] },
        { lang: 'gu', expected: gu['auth.loginSuccess'] },
      ] as const;

      for (const c of cases) {
        const res = await request(app)
          .post('/api/v1/auth/login')
          .set('Accept-Language', c.lang)
          .send({
            outletCode: 'CKX-AMD-01',
            email: 'admin@ckx-amd-01.cloudkitchenx.local',
            password: 'CloudKitchen@123',
          });

        expect(res.status).toBe(200);
        expect(res.body.success).toBe(true);
        expect(res.body.message).toBe(c.expected);
        expect(res.body.data.accessToken).toBeTruthy();
        expect(res.body.data.refreshToken).toBeTruthy();
        expect(res.body.data.user.passwordHash).toBeUndefined();
        expect(res.body.data.user.outletId).toBe(outlet1Id);
        expect(res.body.data.outlet.code).toBe('CKX-AMD-01');
      }
    });

    it('rejects invalid credentials and validation failures with localized error format', async () => {
      const badPass = await request(app)
        .post('/api/v1/auth/login')
        .set('Accept-Language', 'gu')
        .send({
          outletCode: 'CKX-AMD-01',
          email: 'admin@ckx-amd-01.cloudkitchenx.local',
          password: 'WrongPassword!',
        });

      expect(badPass.status).toBe(401);
      expect(badPass.body.error.code).toBe('INVALID_CREDENTIALS');
      expect(badPass.body.error.message).toBe(gu['error.invalidCredentials']);

      const badPayload = await request(app)
        .post('/api/v1/auth/login')
        .set('Accept-Language', 'hi')
        .send({ outletCode: 'CKX-AMD-01', email: 'not-an-email' });

      expect(badPayload.status).toBe(400);
      expect(badPayload.body.error.code).toBe('VALIDATION_ERROR');
      expect(badPayload.body.error.message).toBe(hi['error.validationFailed']);
      expect(Array.isArray(badPayload.body.error.details)).toBe(true);
    });

    it('rejects missing, tampered, expired, and wrong-type JWT tokens', async () => {
      const missingRes = await request(app)
        .get('/api/v1/auth/me')
        .set('Accept-Language', 'en');
      expect(missingRes.status).toBe(401);
      expect(missingRes.body.error.code).toBe('UNAUTHORIZED');

      const tamperedRes = await request(app)
        .get('/api/v1/auth/me')
        .set('Authorization', `Bearer ${outlet1AdminToken}tampered`);
      expect(tamperedRes.status).toBe(401);
      expect(tamperedRes.body.error.code).toBe('TOKEN_INVALID');

      const expiredToken = jwt.sign(
        {
          sub: outlet2AdminUserId,
          outletId: outlet2Id,
          role: 'OUTLET_ADMIN',
          tokenType: 'access',
        },
        env.JWT_ACCESS_SECRET,
        { expiresIn: -10 }
      );
      const expiredRes = await request(app)
        .get('/api/v1/auth/me')
        .set('Accept-Language', 'hi')
        .set('Authorization', `Bearer ${expiredToken}`);
      expect(expiredRes.status).toBe(401);
      expect(expiredRes.body.error.code).toBe('TOKEN_EXPIRED');
      expect(expiredRes.body.error.message).toBe(hi['error.tokenExpired']);

      // Refresh token must NOT be accepted on Bearer access routes
      const wrongTypeRes = await request(app)
        .get('/api/v1/auth/me')
        .set('Authorization', `Bearer ${outlet1AdminRefresh}`);
      expect(wrongTypeRes.status).toBe(401);
      expect(wrongTypeRes.body.error.code).toBe('TOKEN_INVALID');
    });

    it('refreshes access tokens using a valid refresh token and rejects access tokens on /refresh', async () => {
      const refreshRes = await request(app)
        .post('/api/v1/auth/refresh')
        .set('Accept-Language', 'gu')
        .send({ refreshToken: outlet1AdminRefresh });

      expect(refreshRes.status).toBe(200);
      expect(refreshRes.body.message).toBe(gu['auth.refreshSuccess']);
      expect(refreshRes.body.data.accessToken).toBeTruthy();

      const meRes = await request(app)
        .get('/api/v1/auth/me')
        .set('Authorization', `Bearer ${refreshRes.body.data.accessToken}`);
      expect(meRes.status).toBe(200);
      expect(meRes.body.data.outlet.code).toBe('CKX-AMD-01');

      const misusedAccess = await request(app)
        .post('/api/v1/auth/refresh')
        .send({ refreshToken: outlet1AdminToken });
      expect(misusedAccess.status).toBe(401);
      expect(misusedAccess.body.error.code).toBe('TOKEN_INVALID');
    });
  });

  describe('Role-Based Access Control (RBAC)', () => {
    it('allows OUTLET_ADMIN to list staff and blocks CASHIER and KITCHEN_STAFF with 403', async () => {
      const adminRes = await request(app)
        .get('/api/v1/staff')
        .set('Authorization', `Bearer ${outlet1AdminToken}`);
      expect(adminRes.status).toBe(200);
      expect(adminRes.body.data.length).toBe(4);

      const cashierRes = await request(app)
        .get('/api/v1/staff')
        .set('Accept-Language', 'hi')
        .set('Authorization', `Bearer ${outlet1CashierToken}`);
      expect(cashierRes.status).toBe(403);
      expect(cashierRes.body.error.code).toBe('FORBIDDEN');
      expect(cashierRes.body.error.message).toBe(hi['error.forbidden']);

      const chefRes = await request(app)
        .get('/api/v1/staff')
        .set('Accept-Language', 'gu')
        .set('Authorization', `Bearer ${outlet1ChefToken}`);
      expect(chefRes.status).toBe(403);
      expect(chefRes.body.error.code).toBe('FORBIDDEN');
      expect(chefRes.body.error.message).toBe(gu['error.forbidden']);
    });

    it('allows all authenticated outlet roles to read their own outlet profile', async () => {
      for (const token of [outlet1AdminToken, outlet1CashierToken, outlet1ChefToken]) {
        const res = await request(app)
          .get('/api/v1/outlet/me')
          .set('Authorization', `Bearer ${token}`);
        expect(res.status).toBe(200);
        expect(res.body.data.id).toBe(outlet1Id);
        expect(res.body.data.code).toBe('CKX-AMD-01');
      }
    });
  });

  describe('Strict Tenant Isolation', () => {
    it('isolates GET /api/v1/staff so each outlet only ever sees its own users', async () => {
      const totalUsersInDb = await UserModel.countDocuments();
      expect(totalUsersInDb).toBeGreaterThanOrEqual(48);

      const o1Res = await request(app)
        .get('/api/v1/staff')
        .set('Authorization', `Bearer ${outlet1AdminToken}`);
      expect(o1Res.status).toBe(200);
      expect(o1Res.body.data).toHaveLength(4);
      for (const user of o1Res.body.data as Array<{ outletId: string }>) {
        expect(user.outletId).toBe(outlet1Id);
      }

      const o2Res = await request(app)
        .get('/api/v1/staff')
        .set('Authorization', `Bearer ${outlet2AdminToken}`);
      expect(o2Res.status).toBe(200);
      expect(o2Res.body.data).toHaveLength(4);
      for (const user of o2Res.body.data as Array<{ outletId: string }>) {
        expect(user.outletId).toBe(outlet2Id);
      }
    });

    it('returns 404 (never leaking existence) when Outlet 1 requests an Outlet 2 staff ID', async () => {
      const res = await request(app)
        .get(`/api/v1/staff/${outlet2AdminUserId}`)
        .set('Accept-Language', 'en')
        .set('Authorization', `Bearer ${outlet1AdminToken}`);

      expect(res.status).toBe(404);
      expect(res.body.error.code).toBe('NOT_FOUND');
      expect(res.body.error.message).toBe(en['error.notFound']);
    });

    it('rejects cross-tenant outletId override attempts via query param or X-Outlet-Id header', async () => {
      const queryForge = await request(app)
        .get(`/api/v1/staff?outletId=${outlet2Id}`)
        .set('Accept-Language', 'hi')
        .set('Authorization', `Bearer ${outlet1AdminToken}`);
      expect(queryForge.status).toBe(403);
      expect(queryForge.body.error.code).toBe('TENANT_MISMATCH');
      expect(queryForge.body.error.message).toBe(hi['error.tenantMismatch']);

      const headerForge = await request(app)
        .get('/api/v1/outlet/me')
        .set('Accept-Language', 'gu')
        .set('X-Outlet-Id', outlet2Id)
        .set('Authorization', `Bearer ${outlet1AdminToken}`);
      expect(headerForge.status).toBe(403);
      expect(headerForge.body.error.code).toBe('TENANT_MISMATCH');
      expect(headerForge.body.error.message).toBe(gu['error.tenantMismatch']);
    });

    it('enforces tenant isolation inside TenantRepository even when foreign outletId is passed in filters', async () => {
      const tenant1 = createTenantContext(outlet1Id);

      // Even if a caller passes outlet2Id inside filter, TenantRepository forces outlet1Id
      const expectedOutlet1Count = await tenant1.users.count();
      const leakedUsers = await tenant1.users.find({ outletId: outlet2Id as never });
      expect(leakedUsers.length).toBeGreaterThanOrEqual(4);
      expect(leakedUsers.length).toBe(expectedOutlet1Count);
      for (const user of leakedUsers) {
        expect(user.outletId.toString()).toBe(outlet1Id);
        expect(user._id.toString()).not.toBe(outlet2AdminUserId);
      }

      // findById, updateById, and deleteById against Outlet 2's user must all return null
      expect(await tenant1.users.findById(outlet2AdminUserId)).toBeNull();
      expect(
        await tenant1.users.updateById(outlet2AdminUserId, { name: 'Hacked Name' })
      ).toBeNull();
      expect(await tenant1.users.deleteById(outlet2AdminUserId)).toBeNull();

      // Confirm Outlet 2's user remained completely untouched in DB
      const tenant2 = createTenantContext(outlet2Id);
      const stillIntact = await tenant2.users.findById(outlet2AdminUserId);
      expect(stillIntact).not.toBeNull();
      expect(stillIntact!.name).not.toBe('Hacked Name');
    });
  });
});
