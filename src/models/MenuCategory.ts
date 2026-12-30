import { Document, Schema, Types, model } from 'mongoose';
import { LocalizedText } from '../i18n/types';
import { localizedTextSchema, optionalLocalizedTextSchema } from './common';

export interface MenuCategoryDocument extends Document {
  outletId: Types.ObjectId;
  slug: string;
  nameI18n: LocalizedText;
  descriptionI18n?: LocalizedText;
  sortOrder: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const menuCategorySchema = new Schema<MenuCategoryDocument>(
  {
    outletId: {
      type: Schema.Types.ObjectId,
      ref: 'Outlet',
      required: true,
      immutable: true,
    },
    slug: { type: String, required: true, trim: true, lowercase: true, maxlength: 80 },
    nameI18n: { type: localizedTextSchema, required: true },
    descriptionI18n: { type: optionalLocalizedTextSchema, required: false },
    sortOrder: { type: Number, default: 0, min: 0 },
    isActive: { type: Boolean, default: true },
  },
  {
    collection: 'menu_categories',
    timestamps: true,
    autoIndex: false,
  }
);

menuCategorySchema.index(
  { outletId: 1, slug: 1 },
  { unique: true, name: 'menu_categories_outlet_slug_unique' }
);
menuCategorySchema.index(
  { outletId: 1, sortOrder: 1 },
  { name: 'menu_categories_outlet_sort_idx' }
);
menuCategorySchema.index(
  { outletId: 1, isActive: 1 },
  { name: 'menu_categories_outlet_active_idx' }
);

export const MenuCategoryModel = model<MenuCategoryDocument>('MenuCategory', menuCategorySchema);
