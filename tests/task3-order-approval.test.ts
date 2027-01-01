import request from 'supertest';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../src/app';
import { connectDatabase, disconnectDatabase } from '../src/db/connection';
import en from '../src/i18n/locales/en.json';
import gu from '../src/i18n/locales/gu.json';
import hi from '../src/i18n/locales/hi.json';
import { resetRateLimitStores } from '../src/middleware/rateLimit';
import { MenuItemModel, OrderModel, OutletModel, UserModel } from '../src/models';

describe('Task 3: Customer Order Approval Workflow', () => {
  const app = createApp();
  let outlet1Id = '';
  let outlet2Id = '';
  let outlet1ItemId = '';
  let outlet2ItemId = '';

  let o1AdminToken = '';
  let o1ManagerToken = '';
  let o1ChefToken = '';
  let o1CashierToken = '';
  let o2CashierToken = '';

  const prevMaxUnapproved = process.env.MAX_UNAPPROVED_CUSTOMER_ORDERS;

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

    const [item1, item2] = await Promise.all([
      MenuItemModel.findOne({ outletId: outlet1._id, isAvailable: true }).exec(),
      MenuItemModel.findOne({ outletId: outlet2._id, isAvailable: true }).exec(),
    ]);

    if (!item1 || !item2) {
      throw new Error('Seeded available menu items are required.');
    }

    outlet1ItemId = item1._id.toString();
    outlet2ItemId = item2._id.toString();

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
    o1ChefToken = await login('CKX-AMD-01', 'chef@ckx-amd-01.cloudkitchenx.local');
    o1CashierToken = await login('CKX-AMD-01', 'cashier@ckx-amd-01.cloudkitchenx.local');
    o2CashierToken = await login('CKX-MUM-05', 'cashier@ckx-mum-05.cloudkitchenx.local');
  });

  beforeEach(async () => {
    await resetRateLimitStores();
  });

  afterEach(() => {
    if (prevMaxUnapproved === undefined) {
      delete process.env.MAX_UNAPPROVED_CUSTOMER_ORDERS;
    } else {
      process.env.MAX_UNAPPROVED_CUSTOMER_ORDERS = prevMaxUnapproved;
    }
  });

  afterAll(async () => {
    await disconnectDatabase();
  });

  it('holds customer orders in PENDING_APPROVAL off the kitchen board, prevents status bypass, enforces RBAC & tenant isolation, and shows waiting/accepted/rejected status', async () => {
    const signupRes = await request(app).post('/api/v1/auth/customer-signup').send({
      outletCode: 'CKX-AMD-01',
      name: 'Approval Flow Customer',
      email: 'approval-flow-cust@example.com',
      password: 'Customer@123',
    });
    expect(signupRes.status).toBe(201);
    const customerId = signupRes.body.data.user.id as string;
    const customerToken = signupRes.body.data.accessToken as string;

    const createdOrderIds: string[] = [];

    try {
      // 1) Customer places order -> starts as PENDING_APPROVAL
      const order1Res = await request(app)
        .post('/api/v1/orders')
        .set('Authorization', `Bearer ${customerToken}`)
        .set('Accept-Language', 'en')
        .send({
          customerName: 'Approval Flow Customer',
          items: [{ menuItemId: outlet1ItemId, quantity: 1 }],
        });

      expect(order1Res.status).toBe(201);
      expect(order1Res.body.data.approvalStatus).toBe('PENDING_APPROVAL');
      expect(order1Res.body.data.approvalStatusLabel).toBe(en['orderApproval.PENDING_APPROVAL']);
      const order1Id = order1Res.body.data.id as string;
      createdOrderIds.push(order1Id);

      // 2) Kitchen staff does NOT see unapproved customer order in list or detail
      const chefListRes = await request(app)
        .get('/api/v1/orders')
        .set('Authorization', `Bearer ${o1ChefToken}`);
      expect(chefListRes.status).toBe(200);
      expect((chefListRes.body.data as Array<{ id: string }>).some((o) => o.id === order1Id)).toBe(
        false
      );

      const chefDetailRes = await request(app)
        .get(`/api/v1/orders/${order1Id}`)
        .set('Authorization', `Bearer ${o1ChefToken}`);
      expect(chefDetailRes.status).toBe(404);

      // 3) Normal status endpoint MUST NOT bypass approval (even for OUTLET_ADMIN or KITCHEN_MANAGER)
      for (const token of [o1AdminToken, o1ManagerToken]) {
        const bypassRes = await request(app)
          .patch(`/api/v1/orders/${order1Id}/status`)
          .set('Authorization', `Bearer ${token}`)
          .set('Accept-Language', 'hi')
          .send({ status: 'CONFIRMED' });
        expect(bypassRes.status).toBe(400);
        expect(bypassRes.body.error.code).toBe('ORDER_AWAITING_APPROVAL');
        expect(bypassRes.body.error.message).toBe(hi['error.orderAwaitingApproval']);
      }

      // 4) CUSTOMER, KITCHEN_STAFF, and KITCHEN_MANAGER cannot approve/reject (403)
      for (const token of [customerToken, o1ChefToken, o1ManagerToken]) {
        const forbiddenRes = await request(app)
          .patch(`/api/v1/orders/${order1Id}/approval`)
          .set('Authorization', `Bearer ${token}`)
          .send({ decision: 'APPROVE' });
        expect(forbiddenRes.status).toBe(403);
      }

      // 5) Cashier from ANOTHER outlet cannot approve/reject (404 cross-tenant isolation)
      const crossTenantRes = await request(app)
        .patch(`/api/v1/orders/${order1Id}/approval`)
        .set('Authorization', `Bearer ${o2CashierToken}`)
        .send({ decision: 'APPROVE' });
      expect(crossTenantRes.status).toBe(404);

      // 6) Cashier of THIS outlet approves -> order enters kitchen board and can transition
      const approveRes = await request(app)
        .patch(`/api/v1/orders/${order1Id}/approval`)
        .set('Authorization', `Bearer ${o1CashierToken}`)
        .set('Accept-Language', 'gu')
        .send({ decision: 'APPROVE' });
      expect(approveRes.status).toBe(200);
      expect(approveRes.body.message).toBe(gu['order.approved']);
      expect(approveRes.body.data.approvalStatus).toBe('APPROVED');
      expect(approveRes.body.data.approvalStatusLabel).toBe(gu['orderApproval.APPROVED']);
      expect(approveRes.body.data.approvedById).toBeTruthy();

      // Re-reviewing an already approved order fails with 400
      const reReviewRes = await request(app)
        .patch(`/api/v1/orders/${order1Id}/approval`)
        .set('Authorization', `Bearer ${o1AdminToken}`)
        .send({ decision: 'REJECT' });
      expect(reReviewRes.status).toBe(400);
      expect(reReviewRes.body.error.code).toBe('ORDER_ALREADY_REVIEWED');

      // Kitchen staff now sees the approved order and can move it to CONFIRMED
      const chefAfterApprove = await request(app)
        .get('/api/v1/orders')
        .set('Authorization', `Bearer ${o1ChefToken}`);
      expect(
        (chefAfterApprove.body.data as Array<{ id: string }>).some((o) => o.id === order1Id)
      ).toBe(true);

      const confirmRes = await request(app)
        .patch(`/api/v1/orders/${order1Id}/status`)
        .set('Authorization', `Bearer ${o1ChefToken}`)
        .send({ status: 'CONFIRMED' });
      expect(confirmRes.status).toBe(200);
      expect(confirmRes.body.data.status).toBe('CONFIRMED');

      // 7) Customer places a 2nd order and OUTLET_ADMIN rejects it with reason
      const order2Res = await request(app)
        .post('/api/v1/orders')
        .set('Authorization', `Bearer ${customerToken}`)
        .send({
          customerName: 'Approval Flow Customer',
          items: [{ menuItemId: outlet1ItemId, quantity: 1 }],
        });
      expect(order2Res.status).toBe(201);
      const order2Id = order2Res.body.data.id as string;
      createdOrderIds.push(order2Id);

      const rejectRes = await request(app)
        .patch(`/api/v1/orders/${order2Id}/approval`)
        .set('Authorization', `Bearer ${o1AdminToken}`)
        .send({ decision: 'REJECT', reason: 'Kitchen closing soon' });
      expect(rejectRes.status).toBe(200);
      expect(rejectRes.body.data.approvalStatus).toBe('REJECTED');
      expect(rejectRes.body.data.status).toBe('CANCELLED');
      expect(rejectRes.body.data.rejectionReason).toBe('Kitchen closing soon');

      // Customer sees accepted & rejected statuses clearly in GET /api/v1/orders
      const custOrders = await request(app)
        .get('/api/v1/orders')
        .set('Authorization', `Bearer ${customerToken}`)
        .set('Accept-Language', 'en');
      expect(custOrders.status).toBe(200);
      const list = custOrders.body.data as Array<{
        id: string;
        approvalStatus: string;
        approvalStatusLabel: string;
        rejectionReason: string | null;
      }>;
      const seen1 = list.find((o) => o.id === order1Id);
      const seen2 = list.find((o) => o.id === order2Id);
      expect(seen1?.approvalStatus).toBe('APPROVED');
      expect(seen1?.approvalStatusLabel).toBe(en['orderApproval.APPROVED']);
      expect(seen2?.approvalStatus).toBe('REJECTED');
      expect(seen2?.approvalStatusLabel).toBe(en['orderApproval.REJECTED']);
      expect(seen2?.rejectionReason).toBe('Kitchen closing soon');
    } finally {
      if (createdOrderIds.length > 0) {
        await OrderModel.deleteMany({ _id: { $in: createdOrderIds } });
      }
      await UserModel.deleteOne({ _id: customerId });
    }
  });

  it('caps unapproved orders per customer across all outlets and leaves staff-created orders unchanged', async () => {
    process.env.MAX_UNAPPROVED_CUSTOMER_ORDERS = '2';

    const signupRes = await request(app).post('/api/v1/auth/customer-signup').send({
      outletCode: 'CKX-AMD-01',
      name: 'Cross Outlet Cap Customer',
      email: 'cross-outlet-cap-cust@example.com',
      password: 'Customer@123',
    });
    expect(signupRes.status).toBe(201);
    const customerId = signupRes.body.data.user.id as string;
    const o1CustToken = signupRes.body.data.accessToken as string;

    const createdOrderIds: string[] = [];

    try {
      // Unapproved order #1 at Outlet 1
      const res1 = await request(app)
        .post('/api/v1/orders')
        .set('Authorization', `Bearer ${o1CustToken}`)
        .send({
          customerName: 'Cross Outlet Cap Customer',
          items: [{ menuItemId: outlet1ItemId, quantity: 1 }],
        });
      expect(res1.status).toBe(201);
      createdOrderIds.push(res1.body.data.id as string);

      // Customer switches to Outlet 2 and places unapproved order #2
      const switchRes = await request(app)
        .post('/api/v1/auth/switch-outlet')
        .set('Authorization', `Bearer ${o1CustToken}`)
        .send({ outletCode: 'CKX-MUM-05' });
      expect(switchRes.status).toBe(200);
      const o2CustToken = switchRes.body.data.accessToken as string;

      const res2 = await request(app)
        .post('/api/v1/orders')
        .set('Authorization', `Bearer ${o2CustToken}`)
        .send({
          customerName: 'Cross Outlet Cap Customer',
          items: [{ menuItemId: outlet2ItemId, quantity: 1 }],
        });
      expect(res2.status).toBe(201);
      createdOrderIds.push(res2.body.data.id as string);

      // Attempt #3 at Outlet 2 -> blocked because total unapproved across Outlet 1 + Outlet 2 == 2
      const res3Blocked = await request(app)
        .post('/api/v1/orders')
        .set('Authorization', `Bearer ${o2CustToken}`)
        .set('Accept-Language', 'en')
        .send({
          customerName: 'Cross Outlet Cap Customer',
          items: [{ menuItemId: outlet2ItemId, quantity: 1 }],
        });
      expect(res3Blocked.status).toBe(429);
      expect(res3Blocked.body.error.code).toBe('UNAPPROVED_ORDER_LIMIT_REACHED');

      // Once Cashier at Outlet 1 approves order #1, customer can place a new order again
      const approve1 = await request(app)
        .patch(`/api/v1/orders/${res1.body.data.id as string}/approval`)
        .set('Authorization', `Bearer ${o1CashierToken}`)
        .send({ decision: 'APPROVE' });
      expect(approve1.status).toBe(200);

      const res3Allowed = await request(app)
        .post('/api/v1/orders')
        .set('Authorization', `Bearer ${o2CustToken}`)
        .send({
          customerName: 'Cross Outlet Cap Customer',
          items: [{ menuItemId: outlet2ItemId, quantity: 1 }],
        });
      expect(res3Allowed.status).toBe(201);
      createdOrderIds.push(res3Allowed.body.data.id as string);

      // Staff-created orders work exactly as before (NOT_REQUIRED, immediate kitchen access)
      const staffOrderRes = await request(app)
        .post('/api/v1/orders')
        .set('Authorization', `Bearer ${o1CashierToken}`)
        .send({
          channel: 'DIRECT',
          customerName: 'Walk-in Guest',
          items: [{ menuItemId: outlet1ItemId, quantity: 1 }],
        });
      expect(staffOrderRes.status).toBe(201);
      expect(staffOrderRes.body.data.approvalStatus).toBe('NOT_REQUIRED');
      const staffOrderId = staffOrderRes.body.data.id as string;
      createdOrderIds.push(staffOrderId);

      const staffConfirm = await request(app)
        .patch(`/api/v1/orders/${staffOrderId}/status`)
        .set('Authorization', `Bearer ${o1ChefToken}`)
        .send({ status: 'CONFIRMED' });
      expect(staffConfirm.status).toBe(200);
      expect(staffConfirm.body.data.status).toBe('CONFIRMED');
    } finally {
      if (createdOrderIds.length > 0) {
        await OrderModel.deleteMany({ _id: { $in: createdOrderIds }, outletId: { $in: [outlet1Id, outlet2Id] } });
      }
      await UserModel.deleteOne({ _id: customerId });
    }
  });
});
