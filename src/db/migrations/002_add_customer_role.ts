import type { Db } from 'mongodb';
import { Migration } from './types';

function usersValidator(roles: readonly string[]): Record<string, unknown> {
  return {
    $jsonSchema: {
      bsonType: 'object',
      required: ['outletId', 'name', 'email', 'passwordHash', 'role', 'preferredLocale', 'isActive'],
      properties: {
        outletId: { bsonType: 'objectId' },
        name: { bsonType: 'string' },
        email: { bsonType: 'string' },
        passwordHash: { bsonType: 'string' },
        role: { enum: roles },
        preferredLocale: { enum: ['en', 'hi', 'gu'] },
        isActive: { bsonType: 'bool' },
      },
    },
  };
}

export const migration002AddCustomerRole: Migration = {
  id: '002_add_customer_role',
  description: 'Allow least-privilege CUSTOMER role in users collection validator.',

  async up(db: Db): Promise<void> {
    await db.command({
      collMod: 'users',
      validator: usersValidator([
        'OUTLET_ADMIN',
        'KITCHEN_MANAGER',
        'KITCHEN_STAFF',
        'CASHIER',
        'CUSTOMER',
      ]),
      validationLevel: 'strict',
      validationAction: 'error',
    });
  },

  async down(db: Db): Promise<void> {
    await db.command({
      collMod: 'users',
      validator: usersValidator(['OUTLET_ADMIN', 'KITCHEN_MANAGER', 'KITCHEN_STAFF', 'CASHIER']),
      validationLevel: 'strict',
      validationAction: 'error',
    });
  },
};
