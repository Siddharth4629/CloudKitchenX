import { NextFunction, Request, Response } from 'express';
import { AppError } from '../errors/AppError';
import { UserRole } from '../models';

export type Permission =
  | 'outlet:read'
  | 'staff:read'
  | 'staff:manage'
  | 'menu:read'
  | 'menu:manage'
  | 'orders:read'
  | 'orders:create'
  | 'orders:approve'
  | 'orders:update_status'
  | 'inventory:read'
  | 'inventory:manage';

export const ROLE_PERMISSIONS: Record<UserRole, readonly Permission[]> = {
  OUTLET_ADMIN: [
    'outlet:read',
    'staff:read',
    'staff:manage',
    'menu:read',
    'menu:manage',
    'orders:read',
    'orders:create',
    'orders:approve',
    'orders:update_status',
    'inventory:read',
    'inventory:manage',
  ],
  KITCHEN_MANAGER: [
    'outlet:read',
    'menu:read',
    'menu:manage',
    'orders:read',
    'orders:update_status',
    'inventory:read',
    'inventory:manage',
  ],
  KITCHEN_STAFF: [
    'outlet:read',
    'menu:read',
    'orders:read',
    'orders:update_status',
    'inventory:read',
  ],
  CASHIER: ['outlet:read', 'menu:read', 'orders:read', 'orders:create', 'orders:approve'],
  CUSTOMER: ['outlet:read', 'menu:read', 'orders:read', 'orders:create'],
};

export function hasPermission(role: UserRole, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role].includes(permission);
}

export function requireRoles(...allowedRoles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.auth) {
      next(
        new AppError({
          statusCode: 401,
          code: 'UNAUTHORIZED',
          messageKey: 'error.unauthorized',
        })
      );
      return;
    }

    if (!allowedRoles.includes(req.auth.role)) {
      next(
        new AppError({
          statusCode: 403,
          code: 'FORBIDDEN',
          messageKey: 'error.forbidden',
        })
      );
      return;
    }

    next();
  };
}

export function requirePermission(permission: Permission) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.auth) {
      next(
        new AppError({
          statusCode: 401,
          code: 'UNAUTHORIZED',
          messageKey: 'error.unauthorized',
        })
      );
      return;
    }

    if (!hasPermission(req.auth.role, permission)) {
      next(
        new AppError({
          statusCode: 403,
          code: 'FORBIDDEN',
          messageKey: 'error.forbidden',
        })
      );
      return;
    }

    next();
  };
}
