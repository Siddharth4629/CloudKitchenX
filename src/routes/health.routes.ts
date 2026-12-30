import { Router } from 'express';
import { checkDatabaseConnection } from '../db/connection';
import { SUPPORTED_LOCALES } from '../i18n';
import { asyncHandler } from '../utils/asyncHandler';

export const healthRouter = Router();

healthRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const checkDb = req.query.checkDb === 'true';
    let databaseStatus: { status: 'connected' | 'unavailable'; message: string } | undefined;

    if (checkDb) {
      const ok = await checkDatabaseConnection();
      databaseStatus = {
        status: ok ? 'connected' : 'unavailable',
        message: req.t(ok ? 'health.dbConnected' : 'health.dbUnavailable'),
      };
    }

    res.status(databaseStatus?.status === 'unavailable' ? 503 : 200).json({
      success: databaseStatus?.status !== 'unavailable',
      message: req.t('health.ok'),
      data: {
        service: 'cloudkitchenx-api',
        locale: req.locale,
        supportedLocales: SUPPORTED_LOCALES,
        timestamp: new Date().toISOString(),
        ...(databaseStatus ? { database: databaseStatus } : {}),
      },
      meta: {
        requestId: req.requestId,
      },
    });
  })
);
