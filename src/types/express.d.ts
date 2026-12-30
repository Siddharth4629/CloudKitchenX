import { TenantContext } from '../db/tenantScope';
import { MessageKey, SupportedLocale, TranslationParams } from '../i18n/types';
import { UserRole } from '../models';

export interface AuthContext {
  userId: string;
  outletId: string;
  role: UserRole;
}

declare global {
  namespace Express {
    interface Request {
      requestId: string;
      locale: SupportedLocale;
      t: (key: MessageKey, params?: TranslationParams) => string;
      auth?: AuthContext;
      tenant?: TenantContext;
    }
  }
}

export {};
