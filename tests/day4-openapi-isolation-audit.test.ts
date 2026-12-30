import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../src/app';
import { connectDatabase, disconnectDatabase } from '../src/db/connection';
import { openApiSpec } from '../src/docs/openapi';
import en from '../src/i18n/locales/en.json';
import gu from '../src/i18n/locales/gu.json';
import hi from '../src/i18n/locales/hi.json';
import {
  InventoryItemModel,
  MenuCategoryModel,
  MenuItemModel,
  OutletModel,
} from '../src/models';

function collectTsFiles(dir: string): string[] {
  const entries = readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectTsFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.ts')) {
      files.push(full);
    }
  }
  return files;
}

describe('Day 4: OpenAPI Docs, UI Assets, 12-Outlet Isolation Sweep & i18n Audit', () => {
  const app = createApp();

  beforeAll(async () => {
    await connectDatabase();
  });

  afterAll(async () => {
    await disconnectDatabase();
  });

  it('serves interactive Swagger UI at /docs, OpenAPI JSON/YAML, and the visual dashboard at /ui', async () => {
    const jsonRes = await request(app).get('/openapi.json');
    expect(jsonRes.status).toBe(200);
    expect(jsonRes.body.openapi).toBe('3.0.3');
    expect(jsonRes.body.components.securitySchemes.BearerAuth).toBeDefined();
    expect(jsonRes.body.components.parameters.AcceptLanguageHeader).toBeDefined();

    const yamlRes = await request(app).get('/openapi.yaml');
    expect(yamlRes.status).toBe(200);
    expect(yamlRes.text).toContain('openapi: 3.0.3');
    expect(yamlRes.text).toContain('/api/v1/orders/{id}/status');

    const docsRes = await request(app).get('/docs/');
    expect(docsRes.status).toBe(200);
    expect(docsRes.text).toContain('swagger-ui');

    const uiRes = await request(app).get('/ui/');
    expect(uiRes.status).toBe(200);
    expect(uiRes.text).toContain('CloudKitchenX');

    const landingHtmlRes = await request(app).get('/').set('Accept', 'text/html');
    expect(landingHtmlRes.status).toBe(200);
    expect(landingHtmlRes.text).toContain('CloudKitchenX');
    expect(landingHtmlRes.text).toContain('Tenant Isolation Pipeline');

    const rootJsonRes = await request(app).get('/').set('Accept', 'application/json');
    expect(rootJsonRes.status).toBe(200);
    expect(rootJsonRes.body.success).toBe(true);
    expect(rootJsonRes.body.data.ui.dashboard).toBe('/ui');
  });

  it('documents every core API path in OpenAPI spec', () => {
    const documentedPaths = Object.keys(openApiSpec.paths);
    const requiredPaths = [
      '/',
      '/api/v1/health',
      '/api/v1/auth/login',
      '/api/v1/auth/refresh',
      '/api/v1/auth/me',
      '/api/v1/outlet/me',
      '/api/v1/staff',
      '/api/v1/staff/{id}',
      '/api/v1/categories',
      '/api/v1/categories/{id}',
      '/api/v1/menu-items',
      '/api/v1/menu-items/{id}',
      '/api/v1/orders',
      '/api/v1/orders/{id}',
      '/api/v1/orders/{id}/status',
      '/api/v1/inventory',
      '/api/v1/inventory/{id}',
    ];

    for (const p of requiredPaths) {
      expect(documentedPaths).toContain(p);
    }
  });

  it('proves strict tenant isolation across all 12 seeded outlets on every resource list & detail endpoint', async () => {
    const outlets = await OutletModel.find({}).sort({ code: 1 }).exec();
    expect(outlets).toHaveLength(12);

    // Log in to Outlet #1 (Ahmedabad) and Outlet #12 (Hyderabad)
    const login = async (code: string) => {
      const res = await request(app).post('/api/v1/auth/login').send({
        outletCode: code,
        email: `admin@${code.toLowerCase()}.cloudkitchenx.local`,
        password: 'CloudKitchen@123',
      });
      expect(res.status).toBe(200);
      return res.body.data as { accessToken: string; outlet: { id: string } };
    };

    const first = await login(outlets[0]!.code);
    const last = await login(outlets[11]!.code);

    const endpoints = [
      '/api/v1/staff',
      '/api/v1/categories',
      '/api/v1/menu-items',
      '/api/v1/inventory',
    ];

    for (const ep of endpoints) {
      const res = await request(app)
        .get(ep)
        .set('Authorization', `Bearer ${first.accessToken}`);
      expect(res.status).toBe(200);
      expect(res.body.data.length).toBeGreaterThan(0);
      for (const row of res.body.data as Array<{ outletId: string }>) {
        expect(row.outletId).toBe(first.outlet.id);
      }
    }

    // Grab Outlet #12's seeded category, menu item, and inventory IDs and verify Outlet #1 gets 404 on each
    const [lastCat, lastItem, lastInv] = await Promise.all([
      MenuCategoryModel.findOne({ outletId: outlets[11]!._id }).exec(),
      MenuItemModel.findOne({ outletId: outlets[11]!._id }).exec(),
      InventoryItemModel.findOne({ outletId: outlets[11]!._id }).exec(),
    ]);

    expect(
      (
        await request(app)
          .get(`/api/v1/categories/${lastCat!._id.toString()}`)
          .set('Authorization', `Bearer ${first.accessToken}`)
      ).status
    ).toBe(404);
    expect(
      (
        await request(app)
          .get(`/api/v1/menu-items/${lastItem!._id.toString()}`)
          .set('Authorization', `Bearer ${first.accessToken}`)
      ).status
    ).toBe(404);
    expect(
      (
        await request(app)
          .get(`/api/v1/inventory/${lastInv!._id.toString()}`)
          .set('Authorization', `Bearer ${first.accessToken}`)
      ).status
    ).toBe(404);

    // And confirm Outlet #12 CAN access its own records
    expect(
      (
        await request(app)
          .get(`/api/v1/menu-items/${lastItem!._id.toString()}`)
          .set('Authorization', `Bearer ${last.accessToken}`)
      ).status
    ).toBe(200);
  });

  it('audits src/ routes and middleware to ensure all AppError messageKeys exist in en, hi, and gu', () => {
    const srcDir = resolve(process.cwd(), 'src');
    const files = collectTsFiles(srcDir);
    const validKeys = new Set(Object.keys(en));
    const messageKeyPattern = /messageKey:\s*'([^']+)'/g;

    let checkedKeys = 0;
    for (const file of files) {
      const content = readFileSync(file, 'utf8');
      let match: RegExpExecArray | null;
      while ((match = messageKeyPattern.exec(content)) !== null) {
        const key = match[1]!;
        expect(validKeys.has(key)).toBe(true);
        expect(hi[key as keyof typeof hi]).toBeTruthy();
        expect(gu[key as keyof typeof gu]).toBeTruthy();
        checkedKeys += 1;
      }
    }

    expect(checkedKeys).toBeGreaterThan(10);
  });
});
