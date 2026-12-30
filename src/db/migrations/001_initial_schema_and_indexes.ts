import type { Db } from 'mongodb';
import { Migration } from './types';

async function ensureCollection(db: Db, name: string, validator: Record<string, unknown>): Promise<void> {
  const existing = await db.listCollections({ name }).toArray();
  if (existing.length === 0) {
    await db.createCollection(name, {
      validator,
      validationLevel: 'strict',
      validationAction: 'error',
    });
  } else {
    await db.command({
      collMod: name,
      validator,
      validationLevel: 'strict',
      validationAction: 'error',
    });
  }
}

const localizedTextValidator = {
  bsonType: 'object',
  required: ['en', 'hi', 'gu'],
  properties: {
    en: { bsonType: 'string' },
    hi: { bsonType: 'string' },
    gu: { bsonType: 'string' },
  },
};

export const migration001InitialSchemaAndIndexes: Migration = {
  id: '001_initial_schema_and_indexes',
  description:
    'Create multi-tenant collections with JSON Schema validators and tenant-first compound indexes.',

  async up(db: Db): Promise<void> {
    await ensureCollection(db, 'outlets', {
      $jsonSchema: {
        bsonType: 'object',
        required: ['code', 'name', 'city', 'state', 'address', 'phone', 'defaultLocale', 'isActive'],
        properties: {
          code: { bsonType: 'string' },
          name: { bsonType: 'string' },
          city: { bsonType: 'string' },
          state: { bsonType: 'string' },
          address: { bsonType: 'string' },
          phone: { bsonType: 'string' },
          timezone: { bsonType: 'string' },
          defaultLocale: { enum: ['en', 'hi', 'gu'] },
          isActive: { bsonType: 'bool' },
        },
      },
    });
    await db.collection('outlets').createIndexes([
      { key: { code: 1 }, unique: true, name: 'outlets_code_unique' },
      { key: { city: 1, isActive: 1 }, name: 'outlets_city_is_active_idx' },
    ]);

    await ensureCollection(db, 'users', {
      $jsonSchema: {
        bsonType: 'object',
        required: ['outletId', 'name', 'email', 'passwordHash', 'role', 'preferredLocale', 'isActive'],
        properties: {
          outletId: { bsonType: 'objectId' },
          name: { bsonType: 'string' },
          email: { bsonType: 'string' },
          passwordHash: { bsonType: 'string' },
          role: { enum: ['OUTLET_ADMIN', 'KITCHEN_MANAGER', 'KITCHEN_STAFF', 'CASHIER'] },
          preferredLocale: { enum: ['en', 'hi', 'gu'] },
          isActive: { bsonType: 'bool' },
        },
      },
    });
    await db.collection('users').createIndexes([
      { key: { outletId: 1, email: 1 }, unique: true, name: 'users_outlet_email_unique' },
      { key: { outletId: 1, role: 1 }, name: 'users_outlet_role_idx' },
      { key: { outletId: 1, isActive: 1 }, name: 'users_outlet_active_idx' },
    ]);

    await ensureCollection(db, 'menu_categories', {
      $jsonSchema: {
        bsonType: 'object',
        required: ['outletId', 'slug', 'nameI18n', 'sortOrder', 'isActive'],
        properties: {
          outletId: { bsonType: 'objectId' },
          slug: { bsonType: 'string' },
          nameI18n: localizedTextValidator,
          sortOrder: { bsonType: ['int', 'long', 'double'] },
          isActive: { bsonType: 'bool' },
        },
      },
    });
    await db.collection('menu_categories').createIndexes([
      { key: { outletId: 1, slug: 1 }, unique: true, name: 'menu_categories_outlet_slug_unique' },
      { key: { outletId: 1, sortOrder: 1 }, name: 'menu_categories_outlet_sort_idx' },
      { key: { outletId: 1, isActive: 1 }, name: 'menu_categories_outlet_active_idx' },
    ]);

    await ensureCollection(db, 'menu_items', {
      $jsonSchema: {
        bsonType: 'object',
        required: ['outletId', 'categoryId', 'sku', 'nameI18n', 'pricePaise', 'dietaryType', 'isAvailable'],
        properties: {
          outletId: { bsonType: 'objectId' },
          categoryId: { bsonType: 'objectId' },
          sku: { bsonType: 'string' },
          nameI18n: localizedTextValidator,
          pricePaise: { bsonType: ['int', 'long', 'double'], minimum: 0 },
          dietaryType: { enum: ['VEG', 'NON_VEG', 'EGG', 'VEGAN', 'JAIN'] },
          prepTimeMins: { bsonType: ['int', 'long', 'double'], minimum: 1 },
          isAvailable: { bsonType: 'bool' },
        },
      },
    });
    await db.collection('menu_items').createIndexes([
      { key: { outletId: 1, sku: 1 }, unique: true, name: 'menu_items_outlet_sku_unique' },
      { key: { outletId: 1, categoryId: 1 }, name: 'menu_items_outlet_category_idx' },
      { key: { outletId: 1, isAvailable: 1 }, name: 'menu_items_outlet_available_idx' },
      { key: { outletId: 1, dietaryType: 1 }, name: 'menu_items_outlet_dietary_idx' },
    ]);

    await ensureCollection(db, 'orders', {
      $jsonSchema: {
        bsonType: 'object',
        required: ['outletId', 'orderNumber', 'status', 'channel', 'customerName', 'items', 'totalPaise', 'createdById'],
        properties: {
          outletId: { bsonType: 'objectId' },
          orderNumber: { bsonType: 'string' },
          status: { enum: ['PENDING', 'CONFIRMED', 'PREPARING', 'READY', 'COMPLETED', 'CANCELLED'] },
          channel: { enum: ['DIRECT', 'ZOMATO', 'SWIGGY', 'PHONE'] },
          customerName: { bsonType: 'string' },
          items: { bsonType: 'array' },
          totalPaise: { bsonType: ['int', 'long', 'double'], minimum: 0 },
          createdById: { bsonType: 'objectId' },
        },
      },
    });
    await db.collection('orders').createIndexes([
      { key: { outletId: 1, orderNumber: 1 }, unique: true, name: 'orders_outlet_order_number_unique' },
      { key: { outletId: 1, status: 1, createdAt: -1 }, name: 'orders_outlet_status_created_idx' },
      { key: { outletId: 1, createdAt: -1 }, name: 'orders_outlet_created_idx' },
      { key: { outletId: 1, createdById: 1 }, name: 'orders_outlet_created_by_idx' },
    ]);

    await ensureCollection(db, 'inventory_items', {
      $jsonSchema: {
        bsonType: 'object',
        required: ['outletId', 'sku', 'nameI18n', 'unit', 'stockQty', 'reorderLevel'],
        properties: {
          outletId: { bsonType: 'objectId' },
          sku: { bsonType: 'string' },
          nameI18n: localizedTextValidator,
          unit: { enum: ['KG', 'GRAM', 'LITER', 'ML', 'PIECE', 'PACKET'] },
          stockQty: { bsonType: ['int', 'long', 'double'], minimum: 0 },
          reorderLevel: { bsonType: ['int', 'long', 'double'], minimum: 0 },
        },
      },
    });
    await db.collection('inventory_items').createIndexes([
      { key: { outletId: 1, sku: 1 }, unique: true, name: 'inventory_items_outlet_sku_unique' },
      { key: { outletId: 1, stockQty: 1 }, name: 'inventory_items_outlet_stock_idx' },
    ]);
  },

  async down(db: Db): Promise<void> {
    const collections = [
      'inventory_items',
      'orders',
      'menu_items',
      'menu_categories',
      'users',
      'outlets',
    ];
    for (const name of collections) {
      const existing = await db.listCollections({ name }).toArray();
      if (existing.length > 0) {
        await db.dropCollection(name);
      }
    }
  },
};
