import { Router } from 'express';
import { FilterQuery, Types } from 'mongoose';
import { z } from 'zod';
import { AppError } from '../errors/AppError';
import { MessageKey, SupportedLocale, pickLocalizedField, translate } from '../i18n';
import { authenticateMiddleware } from '../middleware/auth';
import { requirePermission } from '../middleware/rbac';
import { validateBody, validateQuery } from '../middleware/validate';
import { DIETARY_TYPES, MenuItemDocument } from '../models';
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
  objectIdSchema,
  optionalLocalizedTextInputSchema,
} from '../utils/validationSchemas';

export const menuItemRouter = Router();

menuItemRouter.use(authenticateMiddleware);

const listMenuItemQuerySchema = basePaginationSchema.extend({
  categoryId: objectIdSchema.optional(),
  isAvailable: booleanQuerySchema.optional(),
  dietaryType: z.enum(DIETARY_TYPES).optional(),
  minPricePaise: z.coerce.number().int().min(0).optional(),
  maxPricePaise: z.coerce.number().int().min(0).optional(),
  search: z.string().trim().max(100).optional(),
  sortBy: z.enum(['createdAt', 'pricePaise', 'prepTimeMins', 'sku']).default('createdAt'),
});

function isSafeImageUrl(value: string): boolean {
  if (value.startsWith('/ui/images/')) {
    return !value.includes('..') && /^\/ui\/images\/[a-zA-Z0-9._-]+$/.test(value);
  }
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

const optionalImageUrlSchema = z
  .union([z.string().trim().max(500), z.null()])
  .optional()
  .transform((val) => {
    if (val === undefined) return undefined;
    if (val === null || val === '') return null;
    return val;
  })
  .refine((val) => val === undefined || val === null || isSafeImageUrl(val), {
    message: 'imageUrl must be an http(s) URL or /ui/images/<file> path',
  });

const createMenuItemSchema = z.object({
  categoryId: objectIdSchema,
  sku: z.string().trim().toUpperCase().min(2).max(64),
  nameI18n: localizedTextInputSchema,
  descriptionI18n: optionalLocalizedTextInputSchema,
  pricePaise: z.number().int().min(0),
  dietaryType: z.enum(DIETARY_TYPES).default('VEG'),
  prepTimeMins: z.number().int().min(1).max(240).default(15),
  isAvailable: z.boolean().default(true),
  imageUrl: optionalImageUrlSchema,
});

const updateMenuItemSchema = z
  .object({
    categoryId: objectIdSchema.optional(),
    sku: z.string().trim().toUpperCase().min(2).max(64).optional(),
    nameI18n: localizedTextInputSchema.optional(),
    descriptionI18n: optionalLocalizedTextInputSchema,
    pricePaise: z.number().int().min(0).optional(),
    dietaryType: z.enum(DIETARY_TYPES).optional(),
    prepTimeMins: z.number().int().min(1).max(240).optional(),
    isAvailable: z.boolean().optional(),
    imageUrl: optionalImageUrlSchema,
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided',
  });

function serializeMenuItem(item: MenuItemDocument, locale: SupportedLocale) {
  const dietaryKey = `dietary.${item.dietaryType}` as MessageKey;
  return {
    id: item._id.toString(),
    outletId: item.outletId.toString(),
    categoryId: item.categoryId.toString(),
    sku: item.sku,
    name: pickLocalizedField(item.nameI18n, locale),
    description: pickLocalizedField(item.descriptionI18n, locale),
    nameI18n: item.nameI18n,
    descriptionI18n: item.descriptionI18n ?? null,
    pricePaise: item.pricePaise,
    dietaryType: item.dietaryType,
    dietaryLabel: translate(locale, dietaryKey),
    prepTimeMins: item.prepTimeMins,
    isAvailable: item.isAvailable,
    imageUrl: item.imageUrl ?? null,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
}

menuItemRouter.get(
  '/',
  requirePermission('menu:read'),
  validateQuery(listMenuItemQuerySchema),
  asyncHandler(async (req, res) => {
    const query = req.query as unknown as z.infer<typeof listMenuItemQuerySchema>;
    const filter: FilterQuery<MenuItemDocument> = {};

    if (query.categoryId) {
      filter.categoryId = new Types.ObjectId(query.categoryId);
    }
    if (query.isAvailable !== undefined) {
      filter.isAvailable = query.isAvailable;
    }
    if (query.dietaryType) {
      filter.dietaryType = query.dietaryType;
    }
    if (query.minPricePaise !== undefined || query.maxPricePaise !== undefined) {
      const priceFilter: Record<string, number> = {};
      if (query.minPricePaise !== undefined) priceFilter.$gte = query.minPricePaise;
      if (query.maxPricePaise !== undefined) priceFilter.$lte = query.maxPricePaise;
      filter.pricePaise = priceFilter;
    }
    if (query.search) {
      const regex = new RegExp(escapeRegex(query.search), 'i');
      filter.$or = [
        { sku: regex },
        { 'nameI18n.en': regex },
        { 'nameI18n.hi': regex },
        { 'nameI18n.gu': regex },
      ];
    }

    const sortDir = query.sortOrder === 'asc' ? 1 : -1;
    const [total, items] = await Promise.all([
      req.tenant!.menuItems.count(filter),
      req.tenant!.menuItems.find(filter, null, {
        sort: { [query.sortBy]: sortDir },
        skip: getSkip(query.page, query.limit),
        limit: query.limit,
      }),
    ]);

    res.status(200).json({
      success: true,
      message: req.t('common.fetched'),
      data: items.map((item) => serializeMenuItem(item, req.locale)),
      meta: {
        ...buildPaginationMeta({ page: query.page, limit: query.limit, total }),
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

menuItemRouter.get(
  '/:id',
  requirePermission('menu:read'),
  asyncHandler(async (req, res) => {
    const item = await req.tenant!.menuItems.findById(String(req.params.id ?? ''));
    if (!item) {
      throw new AppError({
        statusCode: 404,
        code: 'NOT_FOUND',
        messageKey: 'error.notFound',
      });
    }

    res.status(200).json({
      success: true,
      message: req.t('common.fetched'),
      data: serializeMenuItem(item, req.locale),
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

menuItemRouter.post(
  '/',
  requirePermission('menu:manage'),
  validateBody(createMenuItemSchema),
  asyncHandler(async (req, res) => {
    const input = req.body as z.infer<typeof createMenuItemSchema>;

    // Ensure the referenced category belongs strictly to THIS outlet
    const category = await req.tenant!.menuCategories.findById(input.categoryId);
    if (!category) {
      throw new AppError({
        statusCode: 404,
        code: 'CATEGORY_NOT_FOUND',
        messageKey: 'error.categoryNotFound',
      });
    }

    const created = await req.tenant!.menuItems.create({
      ...input,
      categoryId: category._id,
    });

    res.status(201).json({
      success: true,
      message: req.t('common.created'),
      data: serializeMenuItem(created, req.locale),
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

menuItemRouter.patch(
  '/:id',
  requirePermission('menu:manage'),
  validateBody(updateMenuItemSchema),
  asyncHandler(async (req, res) => {
    const input = req.body as z.infer<typeof updateMenuItemSchema>;
    const updatePayload: Record<string, unknown> = { ...input };

    if (input.categoryId) {
      const category = await req.tenant!.menuCategories.findById(input.categoryId);
      if (!category) {
        throw new AppError({
          statusCode: 404,
          code: 'CATEGORY_NOT_FOUND',
          messageKey: 'error.categoryNotFound',
        });
      }
      updatePayload.categoryId = category._id;
    }

    const updated = await req.tenant!.menuItems.updateById(String(req.params.id ?? ''), {
      $set: updatePayload,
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
      data: serializeMenuItem(updated, req.locale),
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

menuItemRouter.delete(
  '/:id',
  requirePermission('menu:manage'),
  asyncHandler(async (req, res) => {
    const deleted = await req.tenant!.menuItems.deleteById(String(req.params.id ?? ''));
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
