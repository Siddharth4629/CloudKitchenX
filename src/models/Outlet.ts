import { Document, Schema, model } from 'mongoose';
import { SupportedLocale } from '../i18n/types';
import { LOCALES } from './common';

export interface OutletDocument extends Document {
  code: string;
  name: string;
  city: string;
  state: string;
  address: string;
  phone: string;
  timezone: string;
  defaultLocale: SupportedLocale;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const outletSchema = new Schema<OutletDocument>(
  {
    code: { type: String, required: true, trim: true, uppercase: true, maxlength: 32 },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    city: { type: String, required: true, trim: true, maxlength: 80 },
    state: { type: String, required: true, trim: true, maxlength: 80 },
    address: { type: String, required: true, trim: true, maxlength: 255 },
    phone: { type: String, required: true, trim: true, maxlength: 24 },
    timezone: { type: String, default: 'Asia/Kolkata', maxlength: 64 },
    defaultLocale: { type: String, enum: LOCALES, default: 'en' },
    isActive: { type: Boolean, default: true },
  },
  {
    collection: 'outlets',
    timestamps: true,
    autoIndex: false,
  }
);

outletSchema.index({ code: 1 }, { unique: true, name: 'outlets_code_unique' });
outletSchema.index({ city: 1, isActive: 1 }, { name: 'outlets_city_is_active_idx' });

export const OutletModel = model<OutletDocument>('Outlet', outletSchema);
