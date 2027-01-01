import { Document, Schema, Types, model } from 'mongoose';
import { LocalizedText } from '../i18n/types';
import {
  DIETARY_TYPES,
  DietaryType,
  localizedTextSchema,
  optionalLocalizedTextSchema,
} from './common';

export interface MenuItemDocument extends Document {
  outletId: Types.ObjectId;
  categoryId: Types.ObjectId;
  sku: string;
  nameI18n: LocalizedText;
  descriptionI18n?: LocalizedText;
  pricePaise: number;
  dietaryType: DietaryType;
  prepTimeMins: number;
  isAvailable: boolean;
  imageUrl?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

const menuItemSchema = new Schema<MenuItemDocument>(
  {
    outletId: {
      type: Schema.Types.ObjectId,
      ref: 'Outlet',
      required: true,
      immutable: true,
    },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: 'MenuCategory',
      required: true,
    },
    sku: { type: String, required: true, trim: true, uppercase: true, maxlength: 64 },
    nameI18n: { type: localizedTextSchema, required: true },
    descriptionI18n: { type: optionalLocalizedTextSchema, required: false },
    pricePaise: { type: Number, required: true, min: 0 },
    dietaryType: { type: String, enum: DIETARY_TYPES, default: 'VEG' },
    prepTimeMins: { type: Number, default: 15, min: 1 },
    isAvailable: { type: Boolean, default: true },
    imageUrl: { type: String, trim: true, maxlength: 500, required: false },
  },
  {
    collection: 'menu_items',
    timestamps: true,
    autoIndex: false,
  }
);

menuItemSchema.index(
  { outletId: 1, sku: 1 },
  { unique: true, name: 'menu_items_outlet_sku_unique' }
);
menuItemSchema.index(
  { outletId: 1, categoryId: 1 },
  { name: 'menu_items_outlet_category_idx' }
);
menuItemSchema.index(
  { outletId: 1, isAvailable: 1 },
  { name: 'menu_items_outlet_available_idx' }
);
menuItemSchema.index(
  { outletId: 1, dietaryType: 1 },
  { name: 'menu_items_outlet_dietary_idx' }
);

export const MenuItemModel = model<MenuItemDocument>('MenuItem', menuItemSchema);
