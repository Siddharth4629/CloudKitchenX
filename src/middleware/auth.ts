import { NextFunction, Request, Response } from 'express';
import { Types } from 'mongoose';
import { createTenantContext } from '../db/tenantScope';
import { AppError } from '../errors/AppError';
import { verifyAccessToken } from '../utils/jwt';

function extractForgedOutletId(req: Request): string | undefined {
  const headerOutletId = req.header('x-outlet-id');
  if (headerOutletId && headerOutletId.trim().length > 0) {
    return headerOutletId.trim();
  }

  if (typeof req.query.outletId === 'string' && req.query.outletId.trim().length > 0) {
    return req.query.outletId.trim();
  }

  if (
    req.body &&
    typeof req.body === 'object' &&
    typeof (req.body as Record<string, unknown>).outletId === 'string'
  ) {
    const bodyOutletId = ((req.body as Record<string, unknown>).outletId as string).trim();
    if (bodyOutletId.length > 0) {
      return bodyOutletId;
    }
  }

  return undefined;
}

/**
 * Authenticates Bearer JWT tokens, initializes the request-scoped TenantContext,
 * and rejects any attempt to override outletId via headers, query params, or body.
 */
export function authenticateMiddleware(req: Request, _res: Response, next: NextFunction): void {
  const authHeader = req.header('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    next(
      new AppError({
        statusCode: 401,
        code: 'UNAUTHORIZED',
        messageKey: 'error.unauthorized',
      })
    );
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    next(
      new AppError({
        statusCode: 401,
        code: 'UNAUTHORIZED',
        messageKey: 'error.unauthorized',
      })
    );
    return;
  }

  try {
    const claims = verifyAccessToken(token);

    if (!Types.ObjectId.isValid(claims.sub) || !Types.ObjectId.isValid(claims.outletId)) {
      throw new AppError({
        statusCode: 401,
        code: 'TOKEN_INVALID',
        messageKey: 'error.tokenInvalid',
      });
    }

    const suppliedOutletId = extractForgedOutletId(req);
    if (suppliedOutletId && suppliedOutletId !== claims.outletId) {
      throw new AppError({
        statusCode: 403,
        code: 'TENANT_MISMATCH',
        messageKey: 'error.tenantMismatch',
      });
    }

    req.auth = {
      userId: claims.sub,
      outletId: claims.outletId,
      role: claims.role,
    };
    req.tenant = createTenantContext(claims.outletId);

    next();
  } catch (err) {
    next(err);
  }
}
