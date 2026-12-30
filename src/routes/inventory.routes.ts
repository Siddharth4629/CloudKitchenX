import { Router } from 'express';
import { FilterQuery } from 'mongoose';
import { z } from 'zod';
import { AppError } from '../errors/AppError';
import { SupportedLocale, pickLocalizedField } from '../i18n';
import { authenticateMiddleware } from '../middleware/auth';
import { requirePermission } from '../middleware/rbac';
import { validateBody, validateQuery } from '../middleware/validate';
import { INVENTORY_UNITS, InventoryItemDocument } from '../models';
import { asyncHandler } from '../utils/asyncHandler';
import {
  basePaginationSchema,
  buildPaginationMeta,
  escapeRegex,
  getSkip,
} from '../utils/pagination';
import { booleanQuerySchema, localizedTextInputSchema } from '../utils/validationSchemas';

export const inventoryRouter = Router();

inventoryRouter.use(authenticateMiddleware);

const listInventoryQuerySchema = basePaginationSchema.extend({
  unit: z.enum(INVENTORY_UNITS).optional(),
  lowStockOnly: booleanQuerySchema.optional(),
  search: z.string().trim().max(100).optional(),
  sortBy: z.enum(['stockQty', 'sku', 'createdAt']).default('stockQty'),
  sortOrder: z.enum(['asc', 'desc']).default('asc'),
});

const createInventorySchema = z.object({
  sku: z.string().trim().toUpperCase().min(2).max(64),
  nameI18n: localizedTextInputSchema,
  unit: z.enum(INVENTORY_UNITS),
  stockQty: z.number().min(0),
  reorderLevel: z.number().min(0),
});

const updateInventorySchema = z
  .object({
    sku: z.string().trim().toUpperCase().min(2).max(64).optional(),
    nameI18n: localizedTextInputSchema.optional(),
    unit: z.enum(INVENTORY_UNITS).optional(),
    stockQty: z.number().min(0).optional(),
    reorderLevel: z.number().min(0).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided',
  });

function serializeInventory(item: InventoryItemDocument, locale: SupportedLocale) {
  return {
    id: item._id.toString(),
    outletId: item.outletId.toString(),
    sku: item.sku,
    name: pickLocalizedField(item.nameI18n, locale),
    nameI18n: item.nameI18n,
    unit: item.unit,
    stockQty: item.stockQty,
    reorderLevel: item.reorderLevel,
    isLowStock: item.stockQty <= item.reorderLevel,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
}

inventoryRouter.get(
  '/',
  requirePermission('inventory:read'),
  validateQuery(listInventoryQuerySchema),
  asyncHandler(async (req, res) => {
    const query = req.query as unknown as z.infer<typeof listInventoryQuerySchema>;
    const filter: FilterQuery<InventoryItemDocument> = {};

    if (query.unit) {
      filter.unit = query.unit;
    }
    if (query.lowStockOnly) {
      filter.$expr = { $lte: ['$stockQty', '$reorderLevel'] };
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
      req.tenant!.inventoryItems.count(filter),
      req.tenant!.inventoryItems.find(filter, null, {
        sort: { [query.sortBy]: sortDir },
        skip: getSkip(query.page, query.limit),
        limit: query.limit,
      }),
    ]);

    res.status(200).json({
      success: true,
      message: req.t('common.fetched'),
      data: items.map((item) => serializeInventory(item, req.locale)),
      meta: {
        ...buildPaginationMeta({ page: query.page, limit: query.limit, total }),
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

inventoryRouter.get(
  '/:id',
  requirePermission('inventory:read'),
  asyncHandler(async (req, res) => {
    const item = await req.tenant!.inventoryItems.findById(String(req.params.id ?? ''));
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
      data: serializeInventory(item, req.locale),
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

inventoryRouter.post(
  '/',
  requirePermission('inventory:manage'),
  validateBody(createInventorySchema),
  asyncHandler(async (req, res) => {
    const input = req.body as z.infer<typeof createInventorySchema>;
    const created = await req.tenant!.inventoryItems.create(input);

    res.status(201).json({
      success: true,
      message: req.t('common.created'),
      data: serializeInventory(created, req.locale),
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

inventoryRouter.patch(
  '/:id',
  requirePermission('inventory:manage'),
  validateBody(updateInventorySchema),
  asyncHandler(async (req, res) => {
    const input = req.body as z.infer<typeof updateInventorySchema>;
    const updated = await req.tenant!.inventoryItems.updateById(String(req.params.id ?? ''), {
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
      data: serializeInventory(updated, req.locale),
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

inventoryRouter.delete(
  '/:id',
  requirePermission('inventory:manage'),
  asyncHandler(async (req, res) => {
    const deleted = await req.tenant!.inventoryItems.deleteById(String(req.params.id ?? ''));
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
