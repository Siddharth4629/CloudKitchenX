import { randomBytes } from 'node:crypto';
import { Router } from 'express';
import { FilterQuery, Types } from 'mongoose';
import { z } from 'zod';
import { AppError } from '../errors/AppError';
import { MessageKey, SupportedLocale, pickLocalizedField, translate } from '../i18n';
import { authenticateMiddleware } from '../middleware/auth';
import { requirePermission } from '../middleware/rbac';
import { validateBody, validateQuery } from '../middleware/validate';
import {
  ORDER_CHANNELS,
  ORDER_STATUSES,
  OrderDocument,
  OrderLineItem,
  OrderStatus,
} from '../models';
import { asyncHandler } from '../utils/asyncHandler';
import {
  basePaginationSchema,
  buildPaginationMeta,
  escapeRegex,
  getSkip,
} from '../utils/pagination';
import { objectIdSchema } from '../utils/validationSchemas';

export const orderRouter = Router();

orderRouter.use(authenticateMiddleware);

const ALLOWED_STATUS_TRANSITIONS: Record<OrderStatus, readonly OrderStatus[]> = {
  PENDING: ['CONFIRMED', 'CANCELLED'],
  CONFIRMED: ['PREPARING', 'CANCELLED'],
  PREPARING: ['READY', 'CANCELLED'],
  READY: ['COMPLETED'],
  COMPLETED: [],
  CANCELLED: [],
};

const listOrdersQuerySchema = basePaginationSchema.extend({
  status: z.enum(ORDER_STATUSES).optional(),
  channel: z.enum(ORDER_CHANNELS).optional(),
  search: z.string().trim().max(100).optional(),
  fromDate: z.string().datetime().optional(),
  toDate: z.string().datetime().optional(),
  sortBy: z.enum(['createdAt', 'totalPaise', 'orderNumber']).default('createdAt'),
});

const createOrderSchema = z.object({
  channel: z.enum(ORDER_CHANNELS).default('DIRECT'),
  customerName: z.string().trim().min(2).max(120),
  customerPhone: z.string().trim().max(24).optional(),
  notes: z.string().trim().max(500).optional(),
  items: z
    .array(
      z.object({
        menuItemId: objectIdSchema,
        quantity: z.number().int().min(1).max(50),
        specialInstructions: z.string().trim().max(255).optional(),
      })
    )
    .min(1)
    .max(50),
});

const updateOrderStatusSchema = z.object({
  status: z.enum(ORDER_STATUSES),
});

function generateOrderNumber(): string {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, '0');
  const d = String(now.getUTCDate()).padStart(2, '0');
  const suffix = randomBytes(3).toString('hex').toUpperCase();
  return `ORD-${y}${m}${d}-${suffix}`;
}

function serializeOrder(order: OrderDocument, locale: SupportedLocale) {
  const statusKey = `orderStatus.${order.status}` as MessageKey;
  return {
    id: order._id.toString(),
    outletId: order.outletId.toString(),
    orderNumber: order.orderNumber,
    status: order.status,
    statusLabel: translate(locale, statusKey),
    channel: order.channel,
    customerName: order.customerName,
    customerPhone: order.customerPhone ?? null,
    notes: order.notes ?? null,
    items: order.items.map((item) => ({
      menuItemId: item.menuItemId.toString(),
      sku: item.sku,
      name: pickLocalizedField(item.nameI18n, locale),
      nameI18n: item.nameI18n,
      quantity: item.quantity,
      unitPricePaise: item.unitPricePaise,
      subtotalPaise: item.subtotalPaise,
      specialInstructions: item.specialInstructions ?? null,
    })),
    totalPaise: order.totalPaise,
    createdById: order.createdById.toString(),
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
  };
}

orderRouter.get(
  '/',
  requirePermission('orders:read'),
  validateQuery(listOrdersQuerySchema),
  asyncHandler(async (req, res) => {
    const query = req.query as unknown as z.infer<typeof listOrdersQuerySchema>;
    const filter: FilterQuery<OrderDocument> = {};

    // Customers may only view their own orders
    if (req.auth!.role === 'CUSTOMER') {
      filter.createdById = new Types.ObjectId(req.auth!.userId);
    }

    if (query.status) {
      filter.status = query.status;
    }
    if (query.channel) {
      filter.channel = query.channel;
    }
    if (query.fromDate || query.toDate) {
      const dateFilter: Record<string, Date> = {};
      if (query.fromDate) dateFilter.$gte = new Date(query.fromDate);
      if (query.toDate) dateFilter.$lte = new Date(query.toDate);
      filter.createdAt = dateFilter;
    }
    if (query.search) {
      const regex = new RegExp(escapeRegex(query.search), 'i');
      filter.$or = [{ orderNumber: regex }, { customerName: regex }, { customerPhone: regex }];
    }

    const sortDir = query.sortOrder === 'asc' ? 1 : -1;
    const [total, orders] = await Promise.all([
      req.tenant!.orders.count(filter),
      req.tenant!.orders.find(filter, null, {
        sort: { [query.sortBy]: sortDir },
        skip: getSkip(query.page, query.limit),
        limit: query.limit,
      }),
    ]);

    res.status(200).json({
      success: true,
      message: req.t('common.fetched'),
      data: orders.map((order) => serializeOrder(order, req.locale)),
      meta: {
        ...buildPaginationMeta({ page: query.page, limit: query.limit, total }),
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

orderRouter.get(
  '/:id',
  requirePermission('orders:read'),
  asyncHandler(async (req, res) => {
    const order = await req.tenant!.orders.findById(String(req.params.id ?? ''));
    if (!order || (req.auth!.role === 'CUSTOMER' && order.createdById.toString() !== req.auth!.userId)) {
      throw new AppError({
        statusCode: 404,
        code: 'NOT_FOUND',
        messageKey: 'error.notFound',
      });
    }

    res.status(200).json({
      success: true,
      message: req.t('common.fetched'),
      data: serializeOrder(order, req.locale),
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

orderRouter.post(
  '/',
  requirePermission('orders:create'),
  validateBody(createOrderSchema),
  asyncHandler(async (req, res) => {
    const input = req.body as z.infer<typeof createOrderSchema>;

    // Fetch all referenced menu items strictly scoped to THIS outlet
    const uniqueIds = Array.from(new Set(input.items.map((item) => item.menuItemId)));
    const objectIds = uniqueIds.map((id) => new Types.ObjectId(id));
    const menuItems = await req.tenant!.menuItems.find({ _id: { $in: objectIds } });

    if (menuItems.length !== uniqueIds.length) {
      throw new AppError({
        statusCode: 404,
        code: 'MENU_ITEM_NOT_FOUND',
        messageKey: 'error.menuItemNotFound',
      });
    }

    const menuMap = new Map(menuItems.map((m) => [m._id.toString(), m]));
    const lineItems: OrderLineItem[] = [];
    let totalPaise = 0;

    for (const requested of input.items) {
      const menuItem = menuMap.get(requested.menuItemId)!;
      if (!menuItem.isAvailable) {
        throw new AppError({
          statusCode: 400,
          code: 'MENU_ITEM_UNAVAILABLE',
          messageKey: 'error.menuItemUnavailable',
          messageParams: { sku: menuItem.sku },
        });
      }

      const subtotalPaise = menuItem.pricePaise * requested.quantity;
      totalPaise += subtotalPaise;

      lineItems.push({
        menuItemId: menuItem._id,
        sku: menuItem.sku,
        nameI18n: {
          en: menuItem.nameI18n.en,
          hi: menuItem.nameI18n.hi,
          gu: menuItem.nameI18n.gu,
        },
        quantity: requested.quantity,
        unitPricePaise: menuItem.pricePaise,
        subtotalPaise,
        ...(requested.specialInstructions
          ? { specialInstructions: requested.specialInstructions }
          : {}),
      });
    }

    const created = await req.tenant!.orders.create({
      orderNumber: generateOrderNumber(),
      status: 'PENDING',
      channel: req.auth!.role === 'CUSTOMER' ? 'DIRECT' : input.channel,
      customerName: input.customerName,
      customerPhone: input.customerPhone,
      notes: input.notes,
      items: lineItems,
      totalPaise,
      createdById: new Types.ObjectId(req.auth!.userId),
    });

    res.status(201).json({
      success: true,
      message: req.t('common.created'),
      data: serializeOrder(created, req.locale),
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);

orderRouter.patch(
  '/:id/status',
  requirePermission('orders:update_status'),
  validateBody(updateOrderStatusSchema),
  asyncHandler(async (req, res) => {
    const orderId = String(req.params.id ?? '');
    const { status: nextStatus } = req.body as z.infer<typeof updateOrderStatusSchema>;

    const order = await req.tenant!.orders.findById(orderId);
    if (!order) {
      throw new AppError({
        statusCode: 404,
        code: 'NOT_FOUND',
        messageKey: 'error.notFound',
      });
    }

    const allowedNext = ALLOWED_STATUS_TRANSITIONS[order.status];
    if (!allowedNext.includes(nextStatus)) {
      throw new AppError({
        statusCode: 400,
        code: 'INVALID_STATUS_TRANSITION',
        messageKey: 'error.invalidStatusTransition',
        messageParams: {
          from: req.t(`orderStatus.${order.status}` as MessageKey),
          to: req.t(`orderStatus.${nextStatus}` as MessageKey),
        },
      });
    }

    const updated = await req.tenant!.orders.updateById(order._id, {
      $set: { status: nextStatus },
    });

    res.status(200).json({
      success: true,
      message: req.t('common.updated'),
      data: serializeOrder(updated!, req.locale),
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);
