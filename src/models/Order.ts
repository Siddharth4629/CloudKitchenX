import { Document, Schema, Types, model } from 'mongoose';
import { LocalizedText } from '../i18n/types';
import {
  ORDER_APPROVAL_STATUSES,
  ORDER_CHANNELS,
  ORDER_STATUSES,
  OrderApprovalStatus,
  OrderChannel,
  OrderStatus,
  localizedTextSchema,
} from './common';

export interface OrderLineItem {
  menuItemId: Types.ObjectId;
  sku: string;
  nameI18n: LocalizedText;
  quantity: number;
  unitPricePaise: number;
  subtotalPaise: number;
  specialInstructions?: string;
}

export interface OrderDocument extends Document {
  outletId: Types.ObjectId;
  orderNumber: string;
  status: OrderStatus;
  approvalStatus: OrderApprovalStatus;
  approvedById?: Types.ObjectId | null;
  approvedAt?: Date | null;
  rejectionReason?: string | null;
  channel: OrderChannel;
  customerName: string;
  customerPhone?: string;
  notes?: string;
  items: OrderLineItem[];
  totalPaise: number;
  createdById: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const orderLineItemSchema = new Schema<OrderLineItem>(
  {
    menuItemId: { type: Schema.Types.ObjectId, ref: 'MenuItem', required: true },
    sku: { type: String, required: true, trim: true, uppercase: true, maxlength: 64 },
    nameI18n: { type: localizedTextSchema, required: true },
    quantity: { type: Number, required: true, min: 1 },
    unitPricePaise: { type: Number, required: true, min: 0 },
    subtotalPaise: { type: Number, required: true, min: 0 },
    specialInstructions: { type: String, trim: true, maxlength: 255 },
  },
  { _id: false }
);

const orderSchema = new Schema<OrderDocument>(
  {
    outletId: {
      type: Schema.Types.ObjectId,
      ref: 'Outlet',
      required: true,
      immutable: true,
    },
    orderNumber: { type: String, required: true, trim: true, uppercase: true, maxlength: 40 },
    status: { type: String, enum: ORDER_STATUSES, default: 'PENDING' },
    approvalStatus: {
      type: String,
      enum: ORDER_APPROVAL_STATUSES,
      default: 'NOT_REQUIRED',
      required: true,
    },
    approvedById: { type: Schema.Types.ObjectId, ref: 'User', required: false, default: null },
    approvedAt: { type: Date, required: false, default: null },
    rejectionReason: { type: String, trim: true, maxlength: 300, required: false, default: null },
    channel: { type: String, enum: ORDER_CHANNELS, default: 'DIRECT' },
    customerName: { type: String, required: true, trim: true, maxlength: 120 },
    customerPhone: { type: String, trim: true, maxlength: 24 },
    notes: { type: String, trim: true, maxlength: 500 },
    items: { type: [orderLineItemSchema], required: true, default: [] },
    totalPaise: { type: Number, required: true, min: 0 },
    createdById: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  {
    collection: 'orders',
    timestamps: true,
    autoIndex: false,
  }
);

orderSchema.index(
  { outletId: 1, orderNumber: 1 },
  { unique: true, name: 'orders_outlet_order_number_unique' }
);
orderSchema.index(
  { outletId: 1, status: 1, createdAt: -1 },
  { name: 'orders_outlet_status_created_idx' }
);
orderSchema.index(
  { outletId: 1, createdAt: -1 },
  { name: 'orders_outlet_created_idx' }
);
orderSchema.index(
  { outletId: 1, createdById: 1 },
  { name: 'orders_outlet_created_by_idx' }
);
orderSchema.index(
  { createdById: 1, approvalStatus: 1 },
  { name: 'orders_created_by_approval_idx' }
);
orderSchema.index(
  { outletId: 1, approvalStatus: 1, createdAt: -1 },
  { name: 'orders_outlet_approval_created_idx' }
);

export const OrderModel = model<OrderDocument>('Order', orderSchema);
