import { NextFunction, Request, Response } from 'express';
import { MemoryStore, ipKeyGenerator, rateLimit } from 'express-rate-limit';
import { getRateLimitConfig } from '../config/env';
import { AppError } from '../errors/AppError';

const registeredStores: MemoryStore[] = [];

function createTrackedStore(): MemoryStore {
  const store = new MemoryStore();
  registeredStores.push(store);
  return store;
}

export async function resetRateLimitStores(): Promise<void> {
  await Promise.all(registeredStores.map((store) => store.resetAll()));
}

function getNormalizedIp(req: Request): string {
  const rawIp = req.ip || req.socket.remoteAddress || '127.0.0.1';
  return ipKeyGenerator(rawIp);
}

function getNormalizedBodyEmail(req: Request): string {
  if (req.body && typeof req.body === 'object') {
    const rawEmail = (req.body as Record<string, unknown>).email;
    if (typeof rawEmail === 'string') {
      return rawEmail.trim().toLowerCase();
    }
  }
  return '';
}

function rateLimitHandler(_req: Request, _res: Response, next: NextFunction): void {
  next(
    new AppError({
      statusCode: 429,
      code: 'RATE_LIMIT_EXCEEDED',
      messageKey: 'error.rateLimitExceeded',
    })
  );
}

const commonOptions = {
  standardHeaders: 'draft-7' as const,
  legacyHeaders: false,
  handler: rateLimitHandler,
  validate: {
    xForwardedForHeader: false,
    trustProxy: false,
  },
};

/**
 * Limits login attempts per IP + email pair so credential stuffing or brute force
 * against one account is blocked without locking unrelated users behind the same NAT.
 */
export const loginEmailRateLimiter = rateLimit({
  ...commonOptions,
  store: createTrackedStore(),
  windowMs: getRateLimitConfig().loginWindowMs,
  limit: () => getRateLimitConfig().loginMax,
  keyGenerator: (req) => `login:email:${getNormalizedIp(req)}:${getNormalizedBodyEmail(req)}`,
});

/**
 * Secondary IP-wide login safety cap to block spraying across many different emails.
 */
export const loginIpRateLimiter = rateLimit({
  ...commonOptions,
  store: createTrackedStore(),
  windowMs: getRateLimitConfig().loginWindowMs,
  limit: () => getRateLimitConfig().loginIpMax,
  keyGenerator: (req) => `login:ip:${getNormalizedIp(req)}`,
});

export const customerSignUpRateLimiter = rateLimit({
  ...commonOptions,
  store: createTrackedStore(),
  windowMs: getRateLimitConfig().signupWindowMs,
  limit: () => getRateLimitConfig().signupMax,
  keyGenerator: (req) => `signup:${getNormalizedIp(req)}`,
});

export const refreshRateLimiter = rateLimit({
  ...commonOptions,
  store: createTrackedStore(),
  windowMs: getRateLimitConfig().refreshWindowMs,
  limit: () => getRateLimitConfig().refreshMax,
  keyGenerator: (req) => `refresh:${getNormalizedIp(req)}`,
});

export const registerBranchRateLimiter = rateLimit({
  ...commonOptions,
  store: createTrackedStore(),
  windowMs: getRateLimitConfig().registerBranchWindowMs,
  limit: () => getRateLimitConfig().registerBranchMax,
  keyGenerator: (req) => `register-branch:${getNormalizedIp(req)}`,
});

export const switchOutletRateLimiter = rateLimit({
  ...commonOptions,
  store: createTrackedStore(),
  windowMs: getRateLimitConfig().switchOutletWindowMs,
  limit: () => getRateLimitConfig().switchOutletMax,
  keyGenerator: (req) => `switch-outlet:${req.auth?.userId ?? getNormalizedIp(req)}`,
});

/**
 * Per-user order creation limiter: strict for CUSTOMER accounts while providing
 * high headroom for CASHIER / OUTLET_ADMIN staff during busy peak hours.
 */
export const createOrderRateLimiter = rateLimit({
  ...commonOptions,
  store: createTrackedStore(),
  windowMs: getRateLimitConfig().orderWindowMs,
  limit: (req) => {
    const cfg = getRateLimitConfig();
    return req.auth?.role === 'CUSTOMER' ? cfg.customerOrderMax : cfg.staffOrderMax;
  },
  keyGenerator: (req) => `order-create:${req.auth?.userId ?? getNormalizedIp(req)}`,
});
