import { z } from 'zod';

export const objectIdSchema = z
  .string()
  .trim()
  .regex(/^[a-fA-F0-9]{24}$/);

export const localizedTextInputSchema = z.object({
  en: z.string().trim().min(1).max(160),
  hi: z.string().trim().min(1).max(160),
  gu: z.string().trim().min(1).max(160),
});

export const optionalLocalizedTextInputSchema = z
  .object({
    en: z.string().trim().max(500).default(''),
    hi: z.string().trim().max(500).default(''),
    gu: z.string().trim().max(500).default(''),
  })
  .optional();

export const booleanQuerySchema = z.preprocess((val) => {
  if (val === 'true' || val === true) return true;
  if (val === 'false' || val === false) return false;
  return val;
}, z.boolean());
