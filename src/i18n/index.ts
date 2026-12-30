import en from './locales/en.json';
import hi from './locales/hi.json';
import gu from './locales/gu.json';
import { env } from '../config/env';
import {
  LocalizedText,
  MessageKey,
  SUPPORTED_LOCALES,
  SupportedLocale,
  TranslationParams,
} from './types';

const dictionaries: Record<SupportedLocale, Record<MessageKey, string>> = {
  en,
  hi,
  gu,
};

export function isSupportedLocale(value: string): value is SupportedLocale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

/**
 * Resolves the best supported locale ('en' | 'hi' | 'gu') from an optional
 * query parameter override or an HTTP Accept-Language header.
 */
export function resolveLocale(
  acceptLanguage?: string,
  queryLang?: string
): SupportedLocale {
  if (queryLang) {
    const normalized = queryLang.trim().toLowerCase().split(/[-_]/)[0] ?? '';
    if (isSupportedLocale(normalized)) {
      return normalized;
    }
  }

  if (acceptLanguage) {
    const candidates = acceptLanguage
      .split(',')
      .map((part) => {
        const [rawTag = '', ...params] = part.trim().split(';');
        const qParam = params.find((p) => p.trim().startsWith('q='));
        const qValue = qParam ? Number.parseFloat(qParam.trim().slice(2)) : 1;
        const baseLang = rawTag.trim().toLowerCase().split(/[-_]/)[0] ?? '';
        return {
          lang: baseLang,
          q: Number.isNaN(qValue) ? 0 : qValue,
        };
      })
      .filter((entry) => entry.q > 0)
      .sort((a, b) => b.q - a.q);

    for (const candidate of candidates) {
      if (isSupportedLocale(candidate.lang)) {
        return candidate.lang;
      }
    }
  }

  return env.DEFAULT_LOCALE;
}

/**
 * Translates a strongly-typed message key into the requested locale with
 * optional {{placeholder}} interpolation.
 */
export function translate(
  locale: SupportedLocale,
  key: MessageKey,
  params?: TranslationParams
): string {
  const template = dictionaries[locale][key] ?? dictionaries.en[key];
  if (!params) {
    return template;
  }

  return template.replace(/\{\{(\w+)\}\}/g, (_match, token: string) => {
    const replacement = params[token];
    return replacement !== undefined ? String(replacement) : '';
  });
}

/**
 * Picks a localized string from a multilingual JSONB field ({ en, hi, gu }).
 */
export function pickLocalizedField(
  field: LocalizedText | Record<string, unknown> | null | undefined,
  locale: SupportedLocale
): string | null {
  if (!field || typeof field !== 'object') {
    return null;
  }
  const record = field as Record<string, unknown>;
  const localized = record[locale];
  if (typeof localized === 'string' && localized.length > 0) {
    return localized;
  }
  const fallback = record.en;
  return typeof fallback === 'string' ? fallback : null;
}

export * from './types';
