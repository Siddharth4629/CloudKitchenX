import { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import { ZodError, ZodIssue } from 'zod';
import { AppError, ErrorDetail } from '../errors/AppError';
import { MessageKey, translate } from '../i18n';
import { env } from '../config/env';

function mapZodIssueToKey(issue: ZodIssue): MessageKey {
  if (issue.code === 'invalid_type') {
    return issue.received === 'undefined' ? 'validation.required' : 'validation.invalidType';
  }
  if (issue.code === 'too_small') {
    return 'validation.tooSmall';
  }
  if (issue.code === 'too_big') {
    return 'validation.tooBig';
  }
  if (issue.code === 'invalid_string') {
    return 'validation.invalidString';
  }
  if (issue.code === 'invalid_enum_value') {
    return 'validation.invalidEnum';
  }
  return 'validation.generic';
}

function isMongoDuplicateKeyError(err: unknown): boolean {
  return (
    typeof err === 'object' &&
    err !== null &&
    'code' in err &&
    (err as { code?: unknown }).code === 11000
  );
}

export function errorHandlerMiddleware(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  const locale = req.locale ?? env.DEFAULT_LOCALE;
  const t =
    req.t ??
    ((key: MessageKey, params?: Record<string, string | number>) => translate(locale, key, params));
  const requestId = req.requestId ?? 'unknown';

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      error: {
        code: err.code,
        message: t(err.messageKey, err.messageParams),
        ...(err.details && err.details.length > 0 ? { details: err.details } : {}),
        locale,
        requestId,
      },
    });
    return;
  }

  if (err instanceof ZodError) {
    const details: ErrorDetail[] = err.issues.map((issue) => {
      const field = issue.path.length > 0 ? issue.path.join('.') : 'body';
      const key = mapZodIssueToKey(issue);
      return {
        field,
        code: issue.code.toUpperCase(),
        message: t(key, { field }),
      };
    });

    res.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: t('error.validationFailed'),
        details,
        locale,
        requestId,
      },
    });
    return;
  }

  if (err instanceof SyntaxError && 'body' in err) {
    res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_JSON',
        message: t('error.invalidJson'),
        locale,
        requestId,
      },
    });
    return;
  }

  if (isMongoDuplicateKeyError(err)) {
    res.status(409).json({
      success: false,
      error: {
        code: 'CONFLICT',
        message: t('error.conflict'),
        locale,
        requestId,
      },
    });
    return;
  }

  if (err instanceof mongoose.Error.CastError) {
    const field = err.path || 'id';
    res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_IDENTIFIER',
        message: t('error.validationFailed'),
        details: [
          {
            field,
            code: 'INVALID_ID',
            message: t('validation.invalidString', { field }),
          },
        ],
        locale,
        requestId,
      },
    });
    return;
  }

  if (err instanceof mongoose.Error.ValidationError) {
    const details: ErrorDetail[] = Object.keys(err.errors).map((field) => ({
      field,
      code: 'SCHEMA_VALIDATION',
      message: t('validation.generic', { field }),
    }));
    res.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: t('error.validationFailed'),
        details,
        locale,
        requestId,
      },
    });
    return;
  }

  if (env.NODE_ENV !== 'test') {
    console.error(`[${requestId}] Unhandled error:`, err);
  }

  res.status(500).json({
    success: false,
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: t('error.internal'),
      locale,
      requestId,
    },
  });
}
