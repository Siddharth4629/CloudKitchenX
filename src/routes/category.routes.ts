import { Router } from 'express';
import { FilterQuery } from 'mongoose';
import { z } from 'zod';
import { AppError } from '../errors/AppError';
import { SupportedLocale, pickLocalizedField } from '../i18n';
import { authenticateMiddleware } from '../middleware/auth';
import { requirePermission } from '../middleware/rbac';
import { validateBody, validateQuery } from '../middleware/validate';
import { MenuCategoryDocument } from '../models';
import { asyncHandler } from '../utils/asyncHandler';
import {
  basePaginationSchema,
  buildPaginationMeta,
  escapeRegex,
  getSkip,
} from '../utils/pagination';
import {
  booleanQuerySchema,
  localizedTextInputSchema,
  optionalLocalizedTextInputSchema,
} from '../utils/validationSchemas';

export const categoryRouter = Router();

categoryRouter.use(authenticateMiddleware);

const listCategoryQuerySchema = basePaginationSchema.extend({
  isActive: booleanQuerySchema.optional(),
  search: z.string().trim().max(100).optional(),
  sortBy: z.enum(['sortOrder', 'createdAt', 'slug']).default('sortOrder'),
  sortOrder: z.enum(['asc', 'desc']).default('asc'),
});

const createCategorySchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  nameI18n: localizedTextInputSchema,
  descriptionI18n: optionalLocalizedTextInputSchema,
  sortOrder: z.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
});

const updateCategorySchema = z
  .object({
    slug: z
      .string()
      .trim()
      .toLowerCase()
      .min(2)
      .max(80)
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      .optional(),
    nameI18n: localizedTextInputSchema.optional(),
    descriptionI18n: optionalLocalizedTextInputSchema,
    sortOrder: z.number().int().min(0).optional(),
    isActive: z.boolean().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided',
  });

function serializeCategory(category: MenuCategoryDocument, locale: SupportedLocale) {
  return {
    id: category._id.toString(),
    outletId: category.outletId.toString(),
    slug: category.slug,
    name: pickLocalizedField(category.nameI18n, locale),
    description: pickLocalizedField(category.descriptionI18n, locale),
    nameI18n: category.nameI18n,
    descriptionI18n: category.descriptionI18n ?? null,
    sortOrder: category.sortOrder,
    isActive: category.isActive,
    createdAt: category.createdAt,
    updatedAt: category.updatedAt,
  };
}

categoryRouter.get(
  '/',
  requirePermission('menu:read'),
  validateQuery(listCategoryQuerySchema),
  asyncHandler(async (req, res) => {
    const query = req.query as unknown as z.infer<typeof listCategoryQuerySchema>;
    const filter: FilterQuery<MenuCategoryDocument> = {};

    if (query.isActive !== undefined) {
      filter.isActive = query.isActive;
    }
    if (query.search) {
      const regex = new RegExp(escapeRegex(query.search), 'i');
      filter.$or = [
        { slug: regex },
        { 'nameI18n.en': regex },
        { 'nameI18n.hi': regex },
        { 'nameI18n.gu': regex },
      ];
    }

    const sortDir = query.sortOrder === 'asc' ? 1 : -1;
    const [total, categories] = await Promise.all([
      req.tenant!.menuCategories.count(filter),
      req.tenant!.menuCategories.find(filter, null, {
        sort: { [query.sortBy]: sortDir },
        skip: getSkip(query.page, query.limit),
        limit: query.limit,
      }),
    ]);

    res.status(200).json({
      success: true,
      message: req.t('common.fetched'),
      data: categories.map((cat) => serializeCategory(cat, req.locale)),
      meta: {
        ...buildPaginationMeta({ page: query.page, limit: query.limit, total }),
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

categoryRouter.get(
  '/:id',
  requirePermission('menu:read'),
  asyncHandler(async (req, res) => {
    const category = await req.tenant!.menuCategories.findById(String(req.params.id ?? ''));
    if (!category) {
      throw new AppError({
        statusCode: 404,
        code: 'NOT_FOUND',
        messageKey: 'error.notFound',
      });
    }

    res.status(200).json({
      success: true,
      message: req.t('common.fetched'),
      data: serializeCategory(category, req.locale),
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

categoryRouter.post(
  '/',
  requirePermission('menu:manage'),
  validateBody(createCategorySchema),
  asyncHandler(async (req, res) => {
    const input = req.body as z.infer<typeof createCategorySchema>;
    const created = await req.tenant!.menuCategories.create(input);

    res.status(201).json({
      success: true,
      message: req.t('common.created'),
      data: serializeCategory(created, req.locale),
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

categoryRouter.patch(
  '/:id',
  requirePermission('menu:manage'),
  validateBody(updateCategorySchema),
  asyncHandler(async (req, res) => {
    const input = req.body as z.infer<typeof updateCategorySchema>;
    const updated = await req.tenant!.menuCategories.updateById(String(req.params.id ?? ''), {
      $set: input,
    });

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
      data: serializeCategory(updated, req.locale),
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

categoryRouter.delete(
  '/:id',
  requirePermission('menu:manage'),
  asyncHandler(async (req, res) => {
    const id = String(req.params.id ?? '');
    const existing = await req.tenant!.menuCategories.findById(id);
    if (!existing) {
      throw new AppError({
        statusCode: 404,
        code: 'NOT_FOUND',
        messageKey: 'error.notFound',
      });
    }

    const hasItems = await req.tenant!.menuItems.exists({ categoryId: existing._id });
    if (hasItems) {
      throw new AppError({
        statusCode: 409,
        code: 'CATEGORY_HAS_ITEMS',
        messageKey: 'error.categoryHasItems',
      });
    }

    await req.tenant!.menuCategories.deleteById(existing._id);

    res.status(200).json({
      success: true,
      message: req.t('common.deleted'),
      data: { id: existing._id.toString() },
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);
