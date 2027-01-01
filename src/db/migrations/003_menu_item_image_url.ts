import type { Db } from 'mongodb';
import { Migration } from './types';

const localizedTextValidator = {
  bsonType: 'object',
  required: ['en', 'hi', 'gu'],
  properties: {
    en: { bsonType: 'string' },
    hi: { bsonType: 'string' },
    gu: { bsonType: 'string' },
  },
};

function menuItemsValidator(includeImageUrl: boolean): Record<string, unknown> {
  return {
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
        ...(includeImageUrl ? { imageUrl: { bsonType: ['string', 'null'] } } : {}),
      },
    },
  };
}

export const migration003MenuItemImageUrl: Migration = {
  id: '003_menu_item_image_url',
  description: 'Add optional imageUrl property validation to menu_items collection.',

  async up(db: Db): Promise<void> {
    await db.command({
      collMod: 'menu_items',
      validator: menuItemsValidator(true),
      validationLevel: 'strict',
      validationAction: 'error',
    });
  },

  async down(db: Db): Promise<void> {
    await db.command({
      collMod: 'menu_items',
      validator: menuItemsValidator(false),
      validationLevel: 'strict',
      validationAction: 'error',
    });
  },
};
