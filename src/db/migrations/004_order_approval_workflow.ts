import type { Db } from 'mongodb';
import { Migration } from './types';

function ordersValidator(includeApproval: boolean): Record<string, unknown> {
  return {
    $jsonSchema: {
      bsonType: 'object',
      required: [
        'outletId',
        'orderNumber',
        'status',
        ...(includeApproval ? ['approvalStatus'] : []),
        'channel',
        'customerName',
        'items',
        'totalPaise',
        'createdById',
      ],
      properties: {
        outletId: { bsonType: 'objectId' },
        orderNumber: { bsonType: 'string' },
        status: { enum: ['PENDING', 'CONFIRMED', 'PREPARING', 'READY', 'COMPLETED', 'CANCELLED'] },
        ...(includeApproval
          ? {
              approvalStatus: {
                enum: ['NOT_REQUIRED', 'PENDING_APPROVAL', 'APPROVED', 'REJECTED'],
              },
              approvedById: { bsonType: ['objectId', 'null'] },
              approvedAt: { bsonType: ['date', 'null'] },
              rejectionReason: { bsonType: ['string', 'null'] },
            }
          : {}),
        channel: { enum: ['DIRECT', 'ZOMATO', 'SWIGGY', 'PHONE'] },
        customerName: { bsonType: 'string' },
        items: { bsonType: 'array' },
        totalPaise: { bsonType: ['int', 'long', 'double'], minimum: 0 },
        createdById: { bsonType: 'objectId' },
      },
    },
  };
}

export const migration004OrderApprovalWorkflow: Migration = {
  id: '004_order_approval_workflow',
  description:
    'Add approvalStatus workflow fields, backfill existing orders to NOT_REQUIRED, and add approval indexes.',

  async up(db: Db): Promise<void> {
    // Backfill existing orders before tightening validator
    await db
      .collection('orders')
      .updateMany(
        { approvalStatus: { $exists: false } },
        { $set: { approvalStatus: 'NOT_REQUIRED', approvedById: null, approvedAt: null, rejectionReason: null } }
      );

    await db.command({
      collMod: 'orders',
      validator: ordersValidator(true),
      validationLevel: 'strict',
      validationAction: 'error',
    });

    await db.collection('orders').createIndexes([
      {
        key: { createdById: 1, approvalStatus: 1 },
        name: 'orders_created_by_approval_idx',
      },
      {
        key: { outletId: 1, approvalStatus: 1, createdAt: -1 },
        name: 'orders_outlet_approval_created_idx',
      },
    ]);
  },

  async down(db: Db): Promise<void> {
    await db.command({
      collMod: 'orders',
      validator: ordersValidator(false),
      validationLevel: 'strict',
      validationAction: 'error',
    });

    for (const idxName of ['orders_created_by_approval_idx', 'orders_outlet_approval_created_idx']) {
      try {
        await db.collection('orders').dropIndex(idxName);
      } catch {
        // Ignore if index does not exist
      }
    }
  },
};
