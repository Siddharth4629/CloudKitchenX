import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../src/app';
import { parseEnv } from '../src/config/env';
import { connectDatabase, disconnectDatabase } from '../src/db/connection';
import en from '../src/i18n/locales/en.json';
import gu from '../src/i18n/locales/gu.json';
import hi from '../src/i18n/locales/hi.json';
import { OutletModel, UserModel } from '../src/models';

describe('Phase 1: Security Hardening', () => {
  const app = createApp();
  let outlet1Id = '';
  let outlet2Id = '';
  let o1AdminToken = '';
  let o1ManagerToken = '';
  let o1CashierToken = '';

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

    const login = async (code: string, email: string) => {
      const res = await request(app).post('/api/v1/auth/login').send({
        outletCode: code,
        email,
        password: 'CloudKitchen@123',
      });
      expect(res.status).toBe(200);
      return res.body.data.accessToken as string;
    };

    o1AdminToken = await login('CKX-AMD-01', 'admin@ckx-amd-01.cloudkitchenx.local');
    o1ManagerToken = await login('CKX-AMD-01', 'manager@ckx-amd-01.cloudkitchenx.local');
    o1CashierToken = await login('CKX-AMD-01', 'cashier@ckx-amd-01.cloudkitchenx.local');
  });

  afterAll(async () => {
    await disconnectDatabase();
  });

  describe('1. Public Self-Registration Removed', () => {
    it('returns 404 ROUTE_NOT_FOUND for POST /api/v1/auth/register', async () => {
      const res = await request(app)
        .post('/api/v1/auth/register')
        .send({
          outletCode: 'CKX-AMD-01',
          name: 'Rogue Admin',
          email: 'rogue@ckx-amd-01.cloudkitchenx.local',
          password: 'Password@123',
          role: 'OUTLET_ADMIN',
        });

      expect(res.status).toBe(404);
      expect(res.body.error.code).toBe('ROUTE_NOT_FOUND');
    });

    it('only allows an authenticated OUTLET_ADMIN to add staff to their own outlet', async () => {
      const unauth = await request(app).post('/api/v1/staff').send({
        name: 'No Auth User',
        email: 'noauth@ckx-amd-01.cloudkitchenx.local',
        password: 'Password@123',
        role: 'CASHIER',
      });
      expect(unauth.status).toBe(401);

      for (const token of [o1ManagerToken, o1CashierToken]) {
        const nonAdmin = await request(app)
          .post('/api/v1/staff')
          .set('Authorization', `Bearer ${token}`)
          .send({
            name: 'Blocked Staff',
            email: 'blocked@ckx-amd-01.cloudkitchenx.local',
            password: 'Password@123',
            role: 'CASHIER',
          });
        expect(nonAdmin.status).toBe(403);
      }

      // Admin trying to inject another outlet's outletId is rejected
      const crossTenantCreate = await request(app)
        .post('/api/v1/staff')
        .set('Authorization', `Bearer ${o1AdminToken}`)
        .send({
          outletId: outlet2Id,
          name: 'Cross Tenant Staff',
          email: 'cross-staff@ckx-amd-01.cloudkitchenx.local',
          password: 'Password@123',
          role: 'CASHIER',
        });
      expect(crossTenantCreate.status).toBe(403);
      expect(crossTenantCreate.body.error.code).toBe('TENANT_MISMATCH');

      // Admin creating staff in their own outlet succeeds
      const okCreate = await request(app)
        .post('/api/v1/staff')
        .set('Authorization', `Bearer ${o1AdminToken}`)
        .send({
          name: 'Phase1 Verified Staff',
          email: 'phase1-staff@ckx-amd-01.cloudkitchenx.local',
          password: 'Password@123',
          role: 'CASHIER',
        });
      expect(okCreate.status).toBe(201);
      expect(okCreate.body.data.outletId).toBe(outlet1Id);

      await UserModel.deleteOne({ _id: okCreate.body.data.id });
    });
  });

  describe('2. Public Branch Registration Disabled by Default', () => {
    it('blocks POST /api/v1/auth/register-branch by default in en, hi, and gu and reports false in /auth/config', async () => {
      const prevFlag = process.env.ALLOW_PUBLIC_BRANCH_REGISTRATION;
      delete process.env.ALLOW_PUBLIC_BRANCH_REGISTRATION;

      try {
        const configRes = await request(app).get('/api/v1/auth/config');
        expect(configRes.status).toBe(200);
        expect(configRes.body.data.allowPublicBranchRegistration).toBe(false);

        const locales = [
          { lang: 'en', expected: en['error.branchRegistrationDisabled'] },
          { lang: 'hi', expected: hi['error.branchRegistrationDisabled'] },
          { lang: 'gu', expected: gu['error.branchRegistrationDisabled'] },
        ] as const;

        for (const { lang, expected } of locales) {
          const res = await request(app)
            .post('/api/v1/auth/register-branch')
            .set('Accept-Language', lang)
            .send({
              code: 'CKX-BLK-99',
              name: 'Blocked Branch',
              city: 'Rajkot',
              state: 'Gujarat',
              address: '150 Feet Ring Road',
              phone: '+91-281-4001-0199',
              adminName: 'Admin',
              adminEmail: 'admin@blocked.local',
              adminPassword: 'Password@123',
            });

          expect(res.status).toBe(403);
          expect(res.body.error.code).toBe('BRANCH_REGISTRATION_DISABLED');
          expect(res.body.error.message).toBe(expected);
        }
      } finally {
        if (prevFlag !== undefined) {
          process.env.ALLOW_PUBLIC_BRANCH_REGISTRATION = prevFlag;
        }
      }
    });

    it('enables POST /api/v1/auth/register-branch only when ALLOW_PUBLIC_BRANCH_REGISTRATION=true', async () => {
      const prevFlag = process.env.ALLOW_PUBLIC_BRANCH_REGISTRATION;
      process.env.ALLOW_PUBLIC_BRANCH_REGISTRATION = 'true';
      let createdOutletId = '';

      try {
        const configRes = await request(app).get('/api/v1/auth/config');
        expect(configRes.status).toBe(200);
        expect(configRes.body.data.allowPublicBranchRegistration).toBe(true);

        const regRes = await request(app).post('/api/v1/auth/register-branch').send({
          code: 'CKX-P1-88',
          name: 'Phase 1 Flag Branch',
          city: 'Rajkot',
          state: 'Gujarat',
          address: 'Kalawad Road, Rajkot 360001',
          phone: '+91-281-4001-0188',
          defaultLocale: 'en',
          adminName: 'Phase 1 Admin',
          adminEmail: 'admin@ckx-p1-88.cloudkitchenx.local',
          adminPassword: 'Password@123',
        });

        expect(regRes.status).toBe(201);
        createdOutletId = regRes.body.data.outlet.id as string;
      } finally {
        if (prevFlag === undefined) {
          delete process.env.ALLOW_PUBLIC_BRANCH_REGISTRATION;
        } else {
          process.env.ALLOW_PUBLIC_BRANCH_REGISTRATION = prevFlag;
        }
        if (createdOutletId) {
          await UserModel.deleteMany({ outletId: createdOutletId });
          await OutletModel.deleteOne({ _id: createdOutletId });
        }
      }
    });
  });

  describe('3. XSS Prevention in Frontend Scripts', () => {
    it('contains zero innerHTML, outerHTML, insertAdjacentHTML, or document.write sinks in public/app.js and public/landing.js', () => {
      const files = ['public/app.js', 'public/landing.js'];
      const unsafePattern = /\.(innerHTML|outerHTML)\b|insertAdjacentHTML\s*\(|document\.write\s*\(/;

      for (const relPath of files) {
        const source = readFileSync(resolve(process.cwd(), relPath), 'utf8');
        expect(unsafePattern.test(source), `${relPath} must not use unsafe HTML sinks`).toBe(false);
      }
    });

    it('removes public Sign Up form markup from public/index.html', () => {
      const html = readFileSync(resolve(process.cwd(), 'public/index.html'), 'utf8');
      expect(html).not.toContain('id="registerForm"');
      expect(html).not.toContain('id="signUpPane"');
    });
  });

  describe('4. Production JWT Secret Enforcement', () => {
    const validAccess = 'prod-access-secret-9f8e7d6c5b4a3210-strong-key';
    const validRefresh = 'prod-refresh-secret-1a2b3c4d5e6f7890-strong-key';

    it('refuses production startup when JWT secrets are missing', () => {
      expect(() =>
        parseEnv({
          NODE_ENV: 'production',
          MONGODB_URI: 'mongodb://127.0.0.1:27017/cloudkitchenx',
        })
      ).toThrow(/JWT_ACCESS_SECRET/);
    });

    it('refuses production startup when default or placeholder JWT secrets are used', () => {
      expect(() =>
        parseEnv({
          NODE_ENV: 'production',
          MONGODB_URI: 'mongodb://127.0.0.1:27017/cloudkitchenx',
          JWT_ACCESS_SECRET: 'dev-only-access-secret-change-me',
          JWT_REFRESH_SECRET: validRefresh,
        })
      ).toThrow(/JWT_ACCESS_SECRET/);

      expect(() =>
        parseEnv({
          NODE_ENV: 'production',
          MONGODB_URI: 'mongodb://127.0.0.1:27017/cloudkitchenx',
          JWT_ACCESS_SECRET: validAccess,
          JWT_REFRESH_SECRET: 'replace-with-a-strong-32-char-refresh-secret',
        })
      ).toThrow(/JWT_REFRESH_SECRET/);
    });

    it('refuses production startup when JWT secrets are too short or identical', () => {
      expect(() =>
        parseEnv({
          NODE_ENV: 'production',
          MONGODB_URI: 'mongodb://127.0.0.1:27017/cloudkitchenx',
          JWT_ACCESS_SECRET: 'short-secret-1234',
          JWT_REFRESH_SECRET: validRefresh,
        })
      ).toThrow(/JWT_ACCESS_SECRET/);

      expect(() =>
        parseEnv({
          NODE_ENV: 'production',
          MONGODB_URI: 'mongodb://127.0.0.1:27017/cloudkitchenx',
          JWT_ACCESS_SECRET: validAccess,
          JWT_REFRESH_SECRET: validAccess,
        })
      ).toThrow(/different values/);
    });

    it('accepts production startup with distinct strong 32+ char JWT secrets', () => {
      const parsed = parseEnv({
        NODE_ENV: 'production',
        MONGODB_URI: 'mongodb://127.0.0.1:27017/cloudkitchenx',
        JWT_ACCESS_SECRET: validAccess,
        JWT_REFRESH_SECRET: validRefresh,
      });

      expect(parsed.NODE_ENV).toBe('production');
      expect(parsed.JWT_ACCESS_SECRET).toBe(validAccess);
      expect(parsed.JWT_REFRESH_SECRET).toBe(validRefresh);
      expect(parsed.ALLOW_PUBLIC_BRANCH_REGISTRATION).toBe(false);
    });
  });
});
