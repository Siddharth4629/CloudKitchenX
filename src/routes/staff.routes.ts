import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { FilterQuery } from 'mongoose';
import { z } from 'zod';
import { AppError } from '../errors/AppError';
import { SUPPORTED_LOCALES } from '../i18n/types';
import { authenticateMiddleware } from '../middleware/auth';
import { requirePermission } from '../middleware/rbac';
import { validateBody, validateQuery } from '../middleware/validate';
import { STAFF_ROLES, USER_ROLES, UserDocument, UserModel } from '../models';
import { asyncHandler } from '../utils/asyncHandler';
import {
  basePaginationSchema,
  buildPaginationMeta,
  escapeRegex,
  getSkip,
} from '../utils/pagination';
import { booleanQuerySchema } from '../utils/validationSchemas';

export const staffRouter = Router();

staffRouter.use(authenticateMiddleware);

const listStaffQuerySchema = basePaginationSchema.extend({
  role: z.enum(USER_ROLES).optional(),
  isActive: booleanQuerySchema.optional(),
  search: z.string().trim().max(100).optional(),
  sortBy: z.enum(['createdAt', 'name', 'role']).default('createdAt'),
});

const createStaffSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  password: z.string().min(8).max(128),
  role: z.enum(STAFF_ROLES),
  preferredLocale: z.enum(SUPPORTED_LOCALES).default('en'),
  isActive: z.boolean().default(true),
});

const updateStaffSchema = z
  .object({
    name: z.string().trim().min(2).max(120).optional(),
    role: z.enum(STAFF_ROLES).optional(),
    preferredLocale: z.enum(SUPPORTED_LOCALES).optional(),
    isActive: z.boolean().optional(),
    password: z.string().min(8).max(128).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided',
  });

function serializeStaff(user: UserDocument) {
  return {
    id: user._id.toString(),
    outletId: user.outletId.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    preferredLocale: user.preferredLocale,
    isActive: user.isActive,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

staffRouter.get(
  '/',
  requirePermission('staff:read'),
  validateQuery(listStaffQuerySchema),
  asyncHandler(async (req, res) => {
    const query = req.query as unknown as z.infer<typeof listStaffQuerySchema>;
    const filter: FilterQuery<UserDocument> = {};

    if (query.role) {
      filter.role = query.role;
    } else {
      filter.role = { $in: STAFF_ROLES };
    }
    if (query.isActive !== undefined) {
      filter.isActive = query.isActive;
    }
    if (query.search) {
      const regex = new RegExp(escapeRegex(query.search), 'i');
      filter.$or = [{ name: regex }, { email: regex }];
    }

    const sortDir = query.sortOrder === 'asc' ? 1 : -1;
    const [total, users] = await Promise.all([
      req.tenant!.users.count(filter),
      req.tenant!.users.find(
        filter,
        { passwordHash: 0 },
        {
          sort: { [query.sortBy]: sortDir },
          skip: getSkip(query.page, query.limit),
          limit: query.limit,
        }
      ),
    ]);

    res.status(200).json({
      success: true,
      message: req.t('common.fetched'),
      data: users.map(serializeStaff),
      meta: {
        ...buildPaginationMeta({ page: query.page, limit: query.limit, total }),
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

staffRouter.get(
  '/:id',
  requirePermission('staff:read'),
  asyncHandler(async (req, res) => {
    const staffId = String(req.params.id ?? '');
    const user = await req.tenant!.users.findById(staffId, { passwordHash: 0 });
    if (!user) {
      throw new AppError({
        statusCode: 404,
        code: 'NOT_FOUND',
        messageKey: 'error.notFound',
      });
    }

    res.status(200).json({
      success: true,
      message: req.t('common.fetched'),
      data: serializeStaff(user),
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

staffRouter.post(
  '/',
  requirePermission('staff:manage'),
  validateBody(createStaffSchema),
  asyncHandler(async (req, res) => {
    const input = req.body as z.infer<typeof createStaffSchema>;
    const normalizedEmail = input.email.toLowerCase();

    // Report conflict instead of deleting customer account or disrupting staff login
    const existingCustomer = await UserModel.exists({
      email: normalizedEmail,
      role: 'CUSTOMER',
    }).exec();
    if (existingCustomer) {
      throw new AppError({
        statusCode: 409,
        code: 'CUSTOMER_EMAIL_CONFLICT',
        messageKey: 'error.customerEmailConflict',
      });
    }

    const passwordHash = await bcrypt.hash(input.password, 10);

    const created = await req.tenant!.users.create({
      name: input.name,
      email: normalizedEmail,
      passwordHash,
      role: input.role,
      preferredLocale: input.preferredLocale,
      isActive: input.isActive,
    });

    res.status(201).json({
      success: true,
      message: req.t('common.created'),
      data: serializeStaff(created),
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

staffRouter.patch(
  '/:id',
  requirePermission('staff:manage'),
  validateBody(updateStaffSchema),
  asyncHandler(async (req, res) => {
    const staffId = String(req.params.id ?? '');
    const input = req.body as z.infer<typeof updateStaffSchema>;

    if (staffId === req.auth!.userId && input.isActive === false) {
      throw new AppError({
        statusCode: 400,
        code: 'CANNOT_MODIFY_SELF',
        messageKey: 'error.cannotModifySelf',
      });
    }

    const updatePayload: Record<string, unknown> = {};
    if (input.name !== undefined) updatePayload.name = input.name;
    if (input.role !== undefined) updatePayload.role = input.role;
    if (input.preferredLocale !== undefined) updatePayload.preferredLocale = input.preferredLocale;
    if (input.isActive !== undefined) updatePayload.isActive = input.isActive;
    if (input.password !== undefined) {
      updatePayload.passwordHash = await bcrypt.hash(input.password, 10);
    }

    const updated = await req.tenant!.users.updateById(
      staffId,
      { $set: updatePayload },
      { passwordHash: 0 }
    );

    if (!updated) {
      throw new AppError({
        statusCode: 404,
        code: 'NOT_FOUND',
        messageKey: 'error.notFound',
      });
    }

    res.status(200).json({
      success: true,
      message: req.t('common.updated'),
      data: serializeStaff(updated),
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

staffRouter.delete(
  '/:id',
  requirePermission('staff:manage'),
  asyncHandler(async (req, res) => {
    const staffId = String(req.params.id ?? '');

    if (staffId === req.auth!.userId) {
      throw new AppError({
        statusCode: 400,
        code: 'CANNOT_MODIFY_SELF',
        messageKey: 'error.cannotModifySelf',
      });
    }

    const deleted = await req.tenant!.users.deleteById(staffId);
    if (!deleted) {
      throw new AppError({
        statusCode: 404,
        code: 'NOT_FOUND',
        messageKey: 'error.notFound',
      });
    }

    res.status(200).json({
      success: true,
      message: req.t('common.deleted'),
      data: { id: deleted._id.toString() },
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);
