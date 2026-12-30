import { Document, Schema, Types, model } from 'mongoose';
import { LocalizedText } from '../i18n/types';
import { INVENTORY_UNITS, InventoryUnit, localizedTextSchema } from './common';

export interface InventoryItemDocument extends Document {
  outletId: Types.ObjectId;
  sku: string;
  nameI18n: LocalizedText;
  unit: InventoryUnit;
  stockQty: number;
  reorderLevel: number;
  createdAt: Date;
  updatedAt: Date;
}

const inventoryItemSchema = new Schema<InventoryItemDocument>(
  {
    outletId: {
      type: Schema.Types.ObjectId,
      ref: 'Outlet',
      required: true,
      immutable: true,
    },
    sku: { type: String, required: true, trim: true, uppercase: true, maxlength: 64 },
    nameI18n: { type: localizedTextSchema, required: true },
    unit: { type: String, enum: INVENTORY_UNITS, required: true },
    stockQty: { type: Number, required: true, min: 0 },
    reorderLevel: { type: Number, required: true, min: 0 },
  },
  {
    collection: 'inventory_items',
    timestamps: true,
    autoIndex: false,
  }
);

inventoryItemSchema.index(
  { outletId: 1, sku: 1 },
  { unique: true, name: 'inventory_items_outlet_sku_unique' }
);
inventoryItemSchema.index(
  { outletId: 1, stockQty: 1 },
  { name: 'inventory_items_outlet_stock_idx' }
);

export const InventoryItemModel = model<InventoryItemDocument>(
  'InventoryItem',
  inventoryItemSchema
);
