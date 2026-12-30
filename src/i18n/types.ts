import type enMessages from './locales/en.json';

export const SUPPORTED_LOCALES = ['en', 'hi', 'gu'] as const;

export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export type MessageKey = keyof typeof enMessages;

export type TranslationParams = Record<string, string | number>;

export type LocalizedText = {
  en: string;
  hi: string;
  gu: string;
};
