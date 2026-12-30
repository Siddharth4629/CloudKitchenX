import { NextFunction, Request, Response } from 'express';
import { AppError } from '../errors/AppError';

export function notFoundMiddleware(req: Request, _res: Response, next: NextFunction): void {
  next(
    new AppError({
      statusCode: 404,
      code: 'ROUTE_NOT_FOUND',
      messageKey: 'error.routeNotFound',
      messageParams: {
        method: req.method,
        path: req.originalUrl,
      },
    })
  );
}
