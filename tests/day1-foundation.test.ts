import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../src/app';
import en from '../src/i18n/locales/en.json';
import gu from '../src/i18n/locales/gu.json';
import hi from '../src/i18n/locales/hi.json';

describe('Day 1 Foundation: Localization, Health & Consistent Error Format', () => {
  const app = createApp();

  it('keeps en, hi, and gu locale dictionaries strictly in sync with identical keys', () => {
    const enKeys = Object.keys(en).sort();
    const hiKeys = Object.keys(hi).sort();
    const guKeys = Object.keys(gu).sort();

    expect(hiKeys).toEqual(enKeys);
    expect(guKeys).toEqual(enKeys);

    for (const key of enKeys) {
      expect(en[key as keyof typeof en].trim().length).toBeGreaterThan(0);
      expect(hi[key as keyof typeof hi].trim().length).toBeGreaterThan(0);
      expect(gu[key as keyof typeof gu].trim().length).toBeGreaterThan(0);
    }
  });

  it('returns localized English health response by default', async () => {
    const res = await request(app).get('/api/v1/health');

    expect(res.status).toBe(200);
    expect(res.headers['content-language']).toBe('en');
    expect(res.headers['x-request-id']).toBeTruthy();
    expect(res.body.success).toBe(true);
    expect(res.body.message).toBe(en['health.ok']);
    expect(res.body.data.locale).toBe('en');
    expect(res.body.data.supportedLocales).toEqual(['en', 'hi', 'gu']);
  });

  it('returns localized Hindi response when Accept-Language is hi-IN', async () => {
    const res = await request(app)
      .get('/api/v1/health')
      .set('Accept-Language', 'hi-IN,hi;q=0.9,en;q=0.8');

    expect(res.status).toBe(200);
    expect(res.headers['content-language']).toBe('hi');
    expect(res.body.message).toBe(hi['health.ok']);
    expect(res.body.data.locale).toBe('hi');
  });

  it('returns localized Gujarati response when Accept-Language is gu-IN', async () => {
    const res = await request(app)
      .get('/api/v1/health')
      .set('Accept-Language', 'gu-IN,gu;q=0.9');

    expect(res.status).toBe(200);
    expect(res.headers['content-language']).toBe('gu');
    expect(res.body.message).toBe(gu['health.ok']);
    expect(res.body.data.locale).toBe('gu');
  });

  it('supports ?lang= query override and falls back to en for unsupported locales', async () => {
    const guRes = await request(app)
      .get('/api/v1/health?lang=gu')
      .set('Accept-Language', 'en-US');
    expect(guRes.status).toBe(200);
    expect(guRes.body.data.locale).toBe('gu');

    const fallbackRes = await request(app)
      .get('/api/v1/health')
      .set('Accept-Language', 'fr-FR,de;q=0.9');
    expect(fallbackRes.status).toBe(200);
    expect(fallbackRes.body.data.locale).toBe('en');
  });

  it('returns consistent localized error format for 404 routes in en, hi, and gu', async () => {
    const locales = ['en', 'hi', 'gu'] as const;
    for (const locale of locales) {
      const res = await request(app)
        .get('/api/v1/does-not-exist')
        .set('Accept-Language', locale);

      expect(res.status).toBe(404);
      expect(res.headers['content-language']).toBe(locale);
      expect(res.body).toMatchObject({
        success: false,
        error: {
          code: 'ROUTE_NOT_FOUND',
          locale,
        },
      });
      expect(typeof res.body.error.message).toBe('string');
      expect(res.body.error.message).toContain('/api/v1/does-not-exist');
      expect(typeof res.body.error.requestId).toBe('string');
    }
  });

  it('returns consistent localized error format for malformed JSON bodies', async () => {
    const res = await request(app)
      .post('/api/v1/health')
      .set('Accept-Language', 'hi')
      .set('Content-Type', 'application/json')
      .send('{"broken":');

    expect(res.status).toBe(400);
    expect(res.body).toMatchObject({
      success: false,
      error: {
        code: 'INVALID_JSON',
        message: hi['error.invalidJson'],
        locale: 'hi',
      },
    });
  });
});
