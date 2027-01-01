import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../src/app';
import { connectDatabase, disconnectDatabase } from '../src/db/connection';
import { MenuCategoryModel, MenuItemModel, OutletModel } from '../src/models';

describe('Phase 3: Design, Food Images & Accessibility', () => {
  const app = createApp();
  let outletId = '';
  let categoryId = '';
  let adminToken = '';

  beforeAll(async () => {
    await connectDatabase();

    const outlet = await OutletModel.findOne({ code: 'CKX-AMD-01' }).exec();
    if (!outlet) {
      throw new Error('Seeded outlet CKX-AMD-01 is required.');
    }
    outletId = outlet._id.toString();

    const category = await MenuCategoryModel.findOne({ outletId: outlet._id }).exec();
    if (!category) {
      throw new Error('Seeded menu category is required.');
    }
    categoryId = category._id.toString();

    const loginRes = await request(app).post('/api/v1/auth/login').send({
      outletCode: 'CKX-AMD-01',
      email: 'admin@ckx-amd-01.cloudkitchenx.local',
      password: 'CloudKitchen@123',
    });
    expect(loginRes.status).toBe(200);
    adminToken = loginRes.body.data.accessToken as string;
  });

  afterAll(async () => {
    await disconnectDatabase();
  });

  describe('1. Menu Item Food Image URL Validation', () => {
    it('accepts safe /ui/images/ and https:// imageUrl values, allows clearing to null, and rejects unsafe URLs', async () => {
      const unsafeUrls = [
        'javascript:alert(1)',
        'data:text/html,<script>alert(1)</script>',
        '/ui/images/../app.js',
        'ftp://example.com/dish.png',
      ];

      for (const badUrl of unsafeUrls) {
        const res = await request(app)
          .post('/api/v1/menu-items')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            categoryId,
            sku: 'BAD-IMG-01',
            pricePaise: 15000,
            dietaryType: 'VEG',
            prepTimeMins: 10,
            imageUrl: badUrl,
            nameI18n: { en: 'Bad', hi: 'गलत', gu: 'ખોટું' },
          });
        expect(res.status, `Expected 400 for unsafe imageUrl: ${badUrl}`).toBe(400);
      }

      let createdId = '';
      try {
        const createRes = await request(app)
          .post('/api/v1/menu-items')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            categoryId,
            sku: 'WRAP-P3-01',
            pricePaise: 17900,
            dietaryType: 'VEG',
            prepTimeMins: 12,
            imageUrl: '/ui/images/dish-wrap.svg',
            nameI18n: {
              en: 'Grilled Paneer Wrap',
              hi: 'ग्रिल्ड पनीर रैप',
              gu: 'ગ્રિલ્ડ પનીર રેપ',
            },
          });

        expect(createRes.status).toBe(201);
        expect(createRes.body.data.imageUrl).toBe('/ui/images/dish-wrap.svg');
        createdId = createRes.body.data.id as string;

        const patchHttps = await request(app)
          .patch(`/api/v1/menu-items/${createdId}`)
          .set('Authorization', `Bearer ${adminToken}`)
          .send({ imageUrl: 'https://cdn.example.com/dishes/paneer-wrap.jpg' });

        expect(patchHttps.status).toBe(200);
        expect(patchHttps.body.data.imageUrl).toBe('https://cdn.example.com/dishes/paneer-wrap.jpg');

        const patchNull = await request(app)
          .patch(`/api/v1/menu-items/${createdId}`)
          .set('Authorization', `Bearer ${adminToken}`)
          .send({ imageUrl: null });

        expect(patchNull.status).toBe(200);
        expect(patchNull.body.data.imageUrl).toBeNull();
      } finally {
        if (createdId) {
          await MenuItemModel.deleteOne({ _id: createdId, outletId });
        }
      }
    });
  });

  describe('2. Local Dish Artwork & Placeholder Assets', () => {
    it('serves dish SVG images and fallback placeholder from /ui/images/', async () => {
      const assets = [
        '/ui/images/dish-placeholder.svg',
        '/ui/images/dish-bowl.svg',
        '/ui/images/dish-drink.svg',
        '/ui/images/dish-wrap.svg',
      ];

      for (const assetPath of assets) {
        const res = await request(app).get(assetPath);
        expect(res.status, `Asset ${assetPath} must return 200`).toBe(200);
        expect(res.headers['content-type']).toMatch(/image\/svg\+xml/);
        const bodyText = res.text || (Buffer.isBuffer(res.body) ? res.body.toString('utf8') : '');
        expect(bodyText).toContain('<svg');
      }
    });

    it('includes seeded food image URLs on default menu items', async () => {
      const res = await request(app)
        .get('/api/v1/menu-items?limit=20')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.status).toBe(200);
      const items = res.body.data as Array<{ sku: string; imageUrl: string | null }>;
      const bowl = items.find((i) => i.sku === 'BOWL-PNR-01');
      const chaas = items.find((i) => i.sku === 'BEV-CHAS-01');

      expect(bowl?.imageUrl).toBe('/ui/images/dish-bowl.svg');
      expect(chaas?.imageUrl).toBe('/ui/images/dish-drink.svg');
    });
  });

  describe('3. Responsive Touch Targets, Light/Dark Tokens & Color+Text Badges', () => {
    it('defines >= 44px touch targets, semantic theme tokens, and mobile/tablet breakpoints in styles.css', () => {
      const css = readFileSync(resolve(process.cwd(), 'public/styles.css'), 'utf8');

      expect(css).toContain('--touch-min: 44px');
      expect(css).toContain('min-height: var(--touch-min)');
      expect(css).toContain('--ok-border:');
      expect(css).toContain('--warn-border:');
      expect(css).toContain('--cooking-border:');
      expect(css).toContain('--danger-border:');
      expect(css).toContain('.badge-dot');
      expect(css).toContain('.menu-card-img');
      expect(css).toContain('@media (max-width: 980px)');
      expect(css).toContain('@media (max-width: 640px)');
    });

    it('renders dish placeholder fallback and accessible dot+text status badges in app.js', () => {
      const js = readFileSync(resolve(process.cwd(), 'public/app.js'), 'utf8');

      expect(js).toContain("const DISH_PLACEHOLDER_IMG = '/ui/images/dish-placeholder.svg'");
      expect(js).toContain('function buildStatusBadge(');
      expect(js).toContain('dataset.fallbackApplied');
    });
  });
});
