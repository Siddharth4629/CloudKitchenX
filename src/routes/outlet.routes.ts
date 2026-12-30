import { Router } from 'express';
import { AppError } from '../errors/AppError';
import { authenticateMiddleware } from '../middleware/auth';
import { requirePermission } from '../middleware/rbac';
import { asyncHandler } from '../utils/asyncHandler';

export const outletRouter = Router();

outletRouter.use(authenticateMiddleware);

outletRouter.get(
  '/me',
  requirePermission('outlet:read'),
  asyncHandler(async (req, res) => {
    const outlet = await req.tenant!.getOutlet();
    if (!outlet) {
      throw new AppError({
        statusCode: 404,
        code: 'NOT_FOUND',
        messageKey: 'error.notFound',
      });
    }

    res.status(200).json({
      success: true,
      message: req.t('common.fetched'),
      data: {
        id: outlet._id.toString(),
        code: outlet.code,
        name: outlet.name,
        city: outlet.city,
        state: outlet.state,
        address: outlet.address,
        phone: outlet.phone,
        timezone: outlet.timezone,
        defaultLocale: outlet.defaultLocale,
        isActive: outlet.isActive,
      },
      meta: {
        locale: req.locale,
        requestId: req.requestId,
      },
    });
  })
);
