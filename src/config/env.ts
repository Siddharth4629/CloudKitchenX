import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

export const INSECURE_DEFAULT_JWT_SECRETS = new Set<string>([
  'dev-only-access-secret-change-me',
  'dev-only-refresh-secret-change-me',
  'replace-with-a-strong-32-char-access-secret',
  'replace-with-a-strong-32-char-refresh-secret',
]);

export function parseBooleanEnv(value: string | undefined, defaultValue = false): boolean {
  if (value === undefined || value.trim() === '') {
    return defaultValue;
  }
  const normalized = value.trim().toLowerCase();
  if (normalized === 'true' || normalized === '1' || normalized === 'yes') {
    return true;
  }
  if (normalized === 'false' || normalized === '0' || normalized === 'no') {
    return false;
  }
  return defaultValue;
}

function isInsecureSecret(secret: string): boolean {
  const lower = secret.toLowerCase();
  return (
    INSECURE_DEFAULT_JWT_SECRETS.has(secret) ||
    lower.includes('change-me') ||
    lower.includes('replace-with')
  );
}

export type TrustProxySetting = boolean | number | string;

export function parseTrustProxy(value: string | undefined): TrustProxySetting {
  if (value === undefined || value.trim() === '') {
    return false;
  }
  const trimmed = value.trim();
  const lower = trimmed.toLowerCase();
  if (lower === 'false' || lower === '0' || lower === 'no') {
    return false;
  }
  if (lower === 'true') {
    return true;
  }
  if (/^\d+$/.test(trimmed)) {
    const hops = Number.parseInt(trimmed, 10);
    return hops > 0 ? hops : false;
  }
  return trimmed;
}

export function parsePositiveIntEnv(value: string | undefined, defaultValue: number): number {
  if (value === undefined || value.trim() === '') {
    return defaultValue;
  }
  const parsed = Number.parseInt(value.trim(), 10);
  if (!Number.isFinite(parsed) || parsed < 1) {
    return defaultValue;
  }
  return parsed;
}

export interface RateLimitConfig {
  loginWindowMs: number;
  loginMax: number;
  loginIpMax: number;
  signupWindowMs: number;
  signupMax: number;
  refreshWindowMs: number;
  refreshMax: number;
  registerBranchWindowMs: number;
  registerBranchMax: number;
  switchOutletWindowMs: number;
  switchOutletMax: number;
  orderWindowMs: number;
  customerOrderMax: number;
  staffOrderMax: number;
}

export function getRateLimitConfig(raw: NodeJS.ProcessEnv = process.env): RateLimitConfig {
  return {
    loginWindowMs: parsePositiveIntEnv(raw.RATE_LIMIT_LOGIN_WINDOW_MS, 15 * 60 * 1000),
    loginMax: parsePositiveIntEnv(raw.RATE_LIMIT_LOGIN_MAX, 10),
    loginIpMax: parsePositiveIntEnv(raw.RATE_LIMIT_LOGIN_IP_MAX, 100),
    signupWindowMs: parsePositiveIntEnv(raw.RATE_LIMIT_SIGNUP_WINDOW_MS, 60 * 60 * 1000),
    signupMax: parsePositiveIntEnv(raw.RATE_LIMIT_SIGNUP_MAX, 10),
    refreshWindowMs: parsePositiveIntEnv(raw.RATE_LIMIT_REFRESH_WINDOW_MS, 15 * 60 * 1000),
    refreshMax: parsePositiveIntEnv(raw.RATE_LIMIT_REFRESH_MAX, 60),
    registerBranchWindowMs: parsePositiveIntEnv(
      raw.RATE_LIMIT_REGISTER_BRANCH_WINDOW_MS,
      60 * 60 * 1000
    ),
    registerBranchMax: parsePositiveIntEnv(raw.RATE_LIMIT_REGISTER_BRANCH_MAX, 10),
    switchOutletWindowMs: parsePositiveIntEnv(
      raw.RATE_LIMIT_SWITCH_OUTLET_WINDOW_MS,
      15 * 60 * 1000
    ),
    switchOutletMax: parsePositiveIntEnv(raw.RATE_LIMIT_SWITCH_OUTLET_MAX, 30),
    orderWindowMs: parsePositiveIntEnv(raw.RATE_LIMIT_ORDER_WINDOW_MS, 15 * 60 * 1000),
    customerOrderMax: parsePositiveIntEnv(raw.RATE_LIMIT_CUSTOMER_ORDER_MAX, 10),
    staffOrderMax: parsePositiveIntEnv(raw.RATE_LIMIT_STAFF_ORDER_MAX, 300),
  };
}

export function getTrustProxySetting(raw: NodeJS.ProcessEnv = process.env): TrustProxySetting {
  return parseTrustProxy(raw.TRUST_PROXY);
}

export function getMaxUnapprovedCustomerOrders(raw: NodeJS.ProcessEnv = process.env): number {
  return parsePositiveIntEnv(raw.MAX_UNAPPROVED_CUSTOMER_ORDERS, 3);
}

const rawEnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  MONGODB_URI: z.string().min(1).default('mongodb://127.0.0.1:27017/cloudkitchenx'),
  JWT_ACCESS_SECRET: z.string().optional(),
  JWT_REFRESH_SECRET: z.string().optional(),
  JWT_ACCESS_EXPIRES_IN: z.string().default('15m'),
  JWT_REFRESH_EXPIRES_IN: z.string().default('7d'),
  DEFAULT_LOCALE: z.enum(['en', 'hi', 'gu']).default('en'),
  ALLOW_PUBLIC_BRANCH_REGISTRATION: z.string().optional(),
  DEMO_MODE: z.string().optional(),
  TRUST_PROXY: z.string().optional(),
});

export interface AppEnv {
  NODE_ENV: 'development' | 'test' | 'production';
  PORT: number;
  MONGODB_URI: string;
  JWT_ACCESS_SECRET: string;
  JWT_REFRESH_SECRET: string;
  JWT_ACCESS_EXPIRES_IN: string;
  JWT_REFRESH_EXPIRES_IN: string;
  DEFAULT_LOCALE: 'en' | 'hi' | 'gu';
  ALLOW_PUBLIC_BRANCH_REGISTRATION: boolean;
  DEMO_MODE: boolean;
  TRUST_PROXY: TrustProxySetting;
  RATE_LIMIT: RateLimitConfig;
  MAX_UNAPPROVED_CUSTOMER_ORDERS: number;
}

export function parseEnv(raw: NodeJS.ProcessEnv): AppEnv {
  const parsed = rawEnvSchema.safeParse(raw);
  if (!parsed.success) {
    throw new Error(
      `Invalid environment configuration: ${JSON.stringify(parsed.error.flatten().fieldErrors)}`
    );
  }

  const data = parsed.data;
  const isProd = data.NODE_ENV === 'production';

  const rawAccess = data.JWT_ACCESS_SECRET?.trim() ?? '';
  const rawRefresh = data.JWT_REFRESH_SECRET?.trim() ?? '';

  if (isProd) {
    if (!rawAccess || rawAccess.length < 32 || isInsecureSecret(rawAccess)) {
      throw new Error(
        'Production startup refused: JWT_ACCESS_SECRET must be set to a strong secret (>= 32 characters) and must not use a default/placeholder value.'
      );
    }
    if (!rawRefresh || rawRefresh.length < 32 || isInsecureSecret(rawRefresh)) {
      throw new Error(
        'Production startup refused: JWT_REFRESH_SECRET must be set to a strong secret (>= 32 characters) and must not use a default/placeholder value.'
      );
    }
    if (rawAccess === rawRefresh) {
      throw new Error(
        'Production startup refused: JWT_ACCESS_SECRET and JWT_REFRESH_SECRET must be different values.'
      );
    }
  }

  const accessSecret = rawAccess || 'dev-only-access-secret-change-me';
  const refreshSecret = rawRefresh || 'dev-only-refresh-secret-change-me';

  if (accessSecret.length < 16 || refreshSecret.length < 16) {
    throw new Error('JWT secrets must be at least 16 characters long.');
  }

  return {
    NODE_ENV: data.NODE_ENV,
    PORT: data.PORT,
    MONGODB_URI: data.MONGODB_URI,
    JWT_ACCESS_SECRET: accessSecret,
    JWT_REFRESH_SECRET: refreshSecret,
    JWT_ACCESS_EXPIRES_IN: data.JWT_ACCESS_EXPIRES_IN,
    JWT_REFRESH_EXPIRES_IN: data.JWT_REFRESH_EXPIRES_IN,
    DEFAULT_LOCALE: data.DEFAULT_LOCALE,
    ALLOW_PUBLIC_BRANCH_REGISTRATION: parseBooleanEnv(
      data.ALLOW_PUBLIC_BRANCH_REGISTRATION,
      false
    ),
    DEMO_MODE: isProd ? false : parseBooleanEnv(data.DEMO_MODE, false),
    TRUST_PROXY: parseTrustProxy(data.TRUST_PROXY),
    RATE_LIMIT: getRateLimitConfig(raw),
    MAX_UNAPPROVED_CUSTOMER_ORDERS: getMaxUnapprovedCustomerOrders(raw),
  };
}

export function isPublicBranchRegistrationEnabled(): boolean {
  return parseBooleanEnv(process.env.ALLOW_PUBLIC_BRANCH_REGISTRATION, false);
}

export function isDemoModeEnabled(): boolean {
  if (process.env.NODE_ENV === 'production') {
    return false;
  }
  return parseBooleanEnv(process.env.DEMO_MODE, false);
}

let loadedEnv: AppEnv;
try {
  loadedEnv = parseEnv(process.env);
} catch (err) {
  console.error((err as Error).message);
  process.exit(1);
}

export const env: AppEnv = loadedEnv;
