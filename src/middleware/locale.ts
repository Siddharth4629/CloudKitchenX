import { NextFunction, Request, Response } from 'express';
import { resolveLocale, translate } from '../i18n';

export function localeMiddleware(req: Request, res: Response, next: NextFunction): void {
  const queryLang = typeof req.query.lang === 'string' ? req.query.lang : undefined;
  const acceptLanguage = req.header('accept-language');
  const locale = resolveLocale(acceptLanguage, queryLang);

  req.locale = locale;
  req.t = (key, params) => translate(locale, key, params);
  res.setHeader('Content-Language', locale);

  next();
}
