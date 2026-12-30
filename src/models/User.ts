import { Document, Schema, Types, model } from 'mongoose';
import { SupportedLocale } from '../i18n/types';
import { LOCALES, USER_ROLES, UserRole } from './common';

export interface UserDocument extends Document {
  outletId: Types.ObjectId;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  preferredLocale: SupportedLocale;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<UserDocument>(
  {
    outletId: {
      type: Schema.Types.ObjectId,
      ref: 'Outlet',
      required: true,
      immutable: true,
    },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    passwordHash: { type: String, required: true, maxlength: 255 },
    role: { type: String, enum: USER_ROLES, required: true },
    preferredLocale: { type: String, enum: LOCALES, default: 'en' },
    isActive: { type: Boolean, default: true },
  },
  {
    collection: 'users',
    timestamps: true,
    autoIndex: false,
  }
);

userSchema.index({ outletId: 1, email: 1 }, { unique: true, name: 'users_outlet_email_unique' });
userSchema.index({ outletId: 1, role: 1 }, { name: 'users_outlet_role_idx' });
userSchema.index({ outletId: 1, isActive: 1 }, { name: 'users_outlet_active_idx' });

export const UserModel = model<UserDocument>('User', userSchema);
