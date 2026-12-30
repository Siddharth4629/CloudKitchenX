import jwt, { JsonWebTokenError, SignOptions, TokenExpiredError } from 'jsonwebtoken';
import { env } from '../config/env';
import { AppError } from '../errors/AppError';
import { USER_ROLES, UserRole } from '../models';

export interface AuthTokenPayload {
  sub: string;
  outletId: string;
  role: UserRole;
  tokenType: 'access' | 'refresh';
}

export interface TokenClaimsInput {
  userId: string;
  outletId: string;
  role: UserRole;
}

export function signAccessToken(input: TokenClaimsInput): string {
  const payload: AuthTokenPayload = {
    sub: input.userId,
    outletId: input.outletId,
    role: input.role,
    tokenType: 'access',
  };

  return jwt.sign(payload, env.JWT_ACCESS_SECRET, {
    expiresIn: env.JWT_ACCESS_EXPIRES_IN as SignOptions['expiresIn'],
  });
}

export function signRefreshToken(input: TokenClaimsInput): string {
  const payload: AuthTokenPayload = {
    sub: input.userId,
    outletId: input.outletId,
    role: input.role,
    tokenType: 'refresh',
  };

  return jwt.sign(payload, env.JWT_REFRESH_SECRET, {
    expiresIn: env.JWT_REFRESH_EXPIRES_IN as SignOptions['expiresIn'],
  });
}

function isValidPayload(
  decoded: unknown,
  expectedType: 'access' | 'refresh'
): decoded is AuthTokenPayload {
  if (!decoded || typeof decoded !== 'object') {
    return false;
  }
  const obj = decoded as Record<string, unknown>;
  return (
    typeof obj.sub === 'string' &&
    obj.sub.length > 0 &&
    typeof obj.outletId === 'string' &&
    obj.outletId.length > 0 &&
    typeof obj.role === 'string' &&
    (USER_ROLES as readonly string[]).includes(obj.role) &&
    obj.tokenType === expectedType
  );
}

function verifyToken(
  token: string,
  secret: string,
  expectedType: 'access' | 'refresh'
): AuthTokenPayload {
  try {
    const decoded = jwt.verify(token, secret);
    if (!isValidPayload(decoded, expectedType)) {
      throw new AppError({
        statusCode: 401,
        code: 'TOKEN_INVALID',
        messageKey: 'error.tokenInvalid',
      });
    }
    return decoded;
  } catch (err) {
    if (err instanceof AppError) {
      throw err;
    }
    if (err instanceof TokenExpiredError) {
      throw new AppError({
        statusCode: 401,
        code: 'TOKEN_EXPIRED',
        messageKey: 'error.tokenExpired',
      });
    }
    if (err instanceof JsonWebTokenError) {
      throw new AppError({
        statusCode: 401,
        code: 'TOKEN_INVALID',
        messageKey: 'error.tokenInvalid',
      });
    }
    throw new AppError({
      statusCode: 401,
      code: 'TOKEN_INVALID',
      messageKey: 'error.tokenInvalid',
    });
  }
}

export function verifyAccessToken(token: string): AuthTokenPayload {
  return verifyToken(token, env.JWT_ACCESS_SECRET, 'access');
}

export function verifyRefreshToken(token: string): AuthTokenPayload {
  return verifyToken(token, env.JWT_REFRESH_SECRET, 'refresh');
}
