import { Schema } from 'mongoose';
import { SUPPORTED_LOCALES } from '../i18n/types';

export const STAFF_ROLES = [
  'OUTLET_ADMIN',
  'KITCHEN_MANAGER',
  'KITCHEN_STAFF',
  'CASHIER',
] as const;
export type StaffRole = (typeof STAFF_ROLES)[number];

export const USER_ROLES = [
  ...STAFF_ROLES,
  'CUSTOMER',
] as const;
export type UserRole = (typeof USER_ROLES)[number];

export const DIETARY_TYPES = ['VEG', 'NON_VEG', 'EGG', 'VEGAN', 'JAIN'] as const;
export type DietaryType = (typeof DIETARY_TYPES)[number];

export const ORDER_STATUSES = [
  'PENDING',
  'CONFIRMED',
  'PREPARING',
  'READY',
  'COMPLETED',
  'CANCELLED',
] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const ORDER_APPROVAL_STATUSES = [
  'NOT_REQUIRED',
  'PENDING_APPROVAL',
  'APPROVED',
  'REJECTED',
] as const;
export type OrderApprovalStatus = (typeof ORDER_APPROVAL_STATUSES)[number];

export const ORDER_CHANNELS = ['DIRECT', 'ZOMATO', 'SWIGGY', 'PHONE'] as const;
export type OrderChannel = (typeof ORDER_CHANNELS)[number];

export const INVENTORY_UNITS = ['KG', 'GRAM', 'LITER', 'ML', 'PIECE', 'PACKET'] as const;
export type InventoryUnit = (typeof INVENTORY_UNITS)[number];

export const LOCALES = SUPPORTED_LOCALES;

export const localizedTextSchema = new Schema(
  {
    en: { type: String, required: true, trim: true },
    hi: { type: String, required: true, trim: true },
    gu: { type: String, required: true, trim: true },
  },
  { _id: false }
);

export const optionalLocalizedTextSchema = new Schema(
  {
    en: { type: String, trim: true, default: '' },
    hi: { type: String, trim: true, default: '' },
    gu: { type: String, trim: true, default: '' },
  },
  { _id: false }
);
