import bcrypt from 'bcryptjs';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../src/app';
import { connectDatabase, disconnectDatabase } from '../src/db/connection';
import { findStaffCustomerEmailConflicts } from '../src/db/staffCustomerConflicts';
import en from '../src/i18n/locales/en.json';
import gu from '../src/i18n/locales/gu.json';
import hi from '../src/i18n/locales/hi.json';
import { resetRateLimitStores } from '../src/middleware/rateLimit';
import { OutletModel, UserModel } from '../src/models';

describe('Task 2: Protect Staff Login & Prevent Email Collisions', () => {
  const app = createApp();
  let outlet1Id = '';
  let outlet2Id = '';
  let o1AdminToken = '';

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

    const adminLogin = await request(app).post('/api/v1/auth/login').send({
      outletCode: 'CKX-AMD-01',
      email: 'admin@ckx-amd-01.cloudkitchenx.local',
      password: 'CloudKitchen@123',
    });
    expect(adminLogin.status).toBe(200);
    o1AdminToken = adminLogin.body.data.accessToken as string;
  });

  beforeEach(async () => {
    await resetRateLimitStores();
  });

  afterAll(async () => {
    await disconnectDatabase();
  });

  describe('1. Block Staff Emails During Customer Sign-Up', () => {
    it('rejects customer-signup when email belongs to staff at any outlet in en, hi, and gu', async () => {
      const locales = [
        { lang: 'en', expected: en['error.emailReservedForStaff'] },
        { lang: 'hi', expected: hi['error.emailReservedForStaff'] },
        { lang: 'gu', expected: gu['error.emailReservedForStaff'] },
      ] as const;

      for (const { lang, expected } of locales) {
        // Staff member belongs to CKX-MUM-05, attacker tries customer-signup without outletCode
        const res = await request(app)
          .post('/api/v1/auth/customer-signup')
          .set('Accept-Language', lang)
          .send({
            name: 'Fake Customer',
            email: 'chef@ckx-mum-05.cloudkitchenx.local',
            password: 'Customer@123',
          });

        expect(res.status).toBe(409);
        expect(res.body.error.code).toBe('EMAIL_RESERVED_FOR_STAFF');
        expect(res.body.error.message).toBe(expected);
      }
    });
  });

  describe('2. Report Customer Email Conflicts Without Deleting Accounts', () => {
    it('rejects staff creation when a customer already uses the email and preserves the customer account', async () => {
      const customerEmail = 'existing-buyer-conflict@example.com';
      const signup = await request(app).post('/api/v1/auth/customer-signup').send({
        name: 'Existing Buyer',
        email: customerEmail,
        password: 'Customer@123',
      });
      expect(signup.status).toBe(201);
      const customerId = signup.body.data.user.id as string;

      try {
        const locales = [
          { lang: 'en', expected: en['error.customerEmailConflict'] },
          { lang: 'hi', expected: hi['error.customerEmailConflict'] },
          { lang: 'gu', expected: gu['error.customerEmailConflict'] },
        ] as const;

        for (const { lang, expected } of locales) {
          const staffRes = await request(app)
            .post('/api/v1/staff')
            .set('Authorization', `Bearer ${o1AdminToken}`)
            .set('Accept-Language', lang)
            .send({
              name: 'New Cashier',
              email: customerEmail,
              password: 'StaffPassword@123',
              role: 'CASHIER',
            });

          expect(staffRes.status).toBe(409);
          expect(staffRes.body.error.code).toBe('CUSTOMER_EMAIL_CONFLICT');
          expect(staffRes.body.error.message).toBe(expected);
        }

        // Verify the customer account was NOT deleted
        const stillExists = await UserModel.findById(customerId).exec();
        expect(stillExists).not.toBeNull();
        expect(stillExists?.role).toBe('CUSTOMER');
      } finally {
        await UserModel.deleteOne({ _id: customerId });
      }
    });

    it('reports pre-existing staff/customer email collisions without deleting accounts and keeps staff login working', async () => {
      const legacyEmail = 'legacy-staff-customer@example.com';
      const staffHash = await bcrypt.hash('StaffSecret@123', 10);
      const custDiffHash = await bcrypt.hash('CustomerSecret@123', 10);

      const created = await UserModel.insertMany([
        {
          outletId: outlet1Id,
          name: 'Legacy Staff',
          email: legacyEmail,
          passwordHash: staffHash,
          role: 'KITCHEN_MANAGER',
          preferredLocale: 'en',
          isActive: true,
        },
        {
          outletId: outlet2Id,
          name: 'Legacy Customer',
          email: legacyEmail,
          passwordHash: custDiffHash,
          role: 'CUSTOMER',
          preferredLocale: 'en',
          isActive: true,
        },
      ]);

      try {
        // Non-destructive audit reports the conflict and deletes nothing
        const conflicts = await findStaffCustomerEmailConflicts();
        const found = conflicts.find((c) => c.email === legacyEmail);
        expect(found).toBeDefined();
        expect(found?.staffAccounts.length).toBe(1);
        expect(found?.customerAccounts.length).toBe(1);

        // Staff logs in seamlessly without outletCode
        const staffLogin = await request(app).post('/api/v1/auth/login').send({
          email: legacyEmail,
          password: 'StaffSecret@123',
        });
        expect(staffLogin.status).toBe(200);
        expect(staffLogin.body.data.user.role).toBe('KITCHEN_MANAGER');
        expect(staffLogin.body.data.outlet.code).toBe('CKX-AMD-01');

        // Customer with distinct password can also still sign in
        const custLogin = await request(app).post('/api/v1/auth/login').send({
          email: legacyEmail,
          password: 'CustomerSecret@123',
        });
        expect(custLogin.status).toBe(200);
        expect(custLogin.body.data.user.role).toBe('CUSTOMER');

        // Even if customer had the SAME password as staff, staff login is still preferred and uninterrupted
        await UserModel.updateOne(
          { _id: created[1]!._id },
          { $set: { passwordHash: staffHash } }
        ).exec();

        const samePassLogin = await request(app).post('/api/v1/auth/login').send({
          email: legacyEmail,
          password: 'StaffSecret@123',
        });
        expect(samePassLogin.status).toBe(200);
        expect(samePassLogin.body.data.user.role).toBe('KITCHEN_MANAGER');

        // Both accounts remain untouched (zero deletions)
        const remainingCount = await UserModel.countDocuments({ email: legacyEmail }).exec();
        expect(remainingCount).toBe(2);
      } finally {
        await UserModel.deleteMany({ _id: { $in: created.map((u) => u._id) } });
      }
    });
  });

  describe('3. Password Verified Before Revealing Multi-Outlet Existence', () => {
    it('returns 401 INVALID_CREDENTIALS for a wrong password on a multi-outlet email and only returns 400 OUTLET_REQUIRED after password matches 2+ outlets', async () => {
      const sharedEmail = 'multi-outlet-secret-check@example.com';
      const sameHash = await bcrypt.hash('ValidSharedPass@123', 10);

      const created = await UserModel.insertMany([
        {
          outletId: outlet1Id,
          name: 'Multi Branch Staff 1',
          email: sharedEmail,
          passwordHash: sameHash,
          role: 'KITCHEN_STAFF',
          preferredLocale: 'en',
          isActive: true,
        },
        {
          outletId: outlet2Id,
          name: 'Multi Branch Staff 2',
          email: sharedEmail,
          passwordHash: sameHash,
          role: 'CASHIER',
          preferredLocale: 'en',
          isActive: true,
        },
      ]);

      try {
        // Wrong password MUST return 401 — must NOT leak 400 OUTLET_REQUIRED
        const wrongPassRes = await request(app).post('/api/v1/auth/login').send({
          email: sharedEmail,
          password: 'WrongPassword@999',
        });
        expect(wrongPassRes.status).toBe(401);
        expect(wrongPassRes.body.error.code).toBe('INVALID_CREDENTIALS');

        // Correct password matching BOTH outlets returns 400 OUTLET_REQUIRED
        const rightPassBothRes = await request(app).post('/api/v1/auth/login').send({
          email: sharedEmail,
          password: 'ValidSharedPass@123',
        });
        expect(rightPassBothRes.status).toBe(400);
        expect(rightPassBothRes.body.error.code).toBe('OUTLET_REQUIRED');

        // If Outlet 2 has a distinct password, providing Outlet 2's password logs in directly without needing outletCode
        const outlet2OnlyHash = await bcrypt.hash('Outlet2UniquePass@123', 10);
        await UserModel.updateOne(
          { _id: created[1]!._id },
          { $set: { passwordHash: outlet2OnlyHash } }
        ).exec();

        const uniquePassRes = await request(app).post('/api/v1/auth/login').send({
          email: sharedEmail,
          password: 'Outlet2UniquePass@123',
        });
        expect(uniquePassRes.status).toBe(200);
        expect(uniquePassRes.body.data.outlet.code).toBe('CKX-MUM-05');
        expect(uniquePassRes.body.data.user.role).toBe('CASHIER');
      } finally {
        await UserModel.deleteMany({ _id: { $in: created.map((u) => u._id) } });
      }
    });
  });
});
