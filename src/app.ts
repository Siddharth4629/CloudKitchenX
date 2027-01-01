import { resolve } from 'node:path';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yaml';
import { getTrustProxySetting } from './config/env';
import { openApiSpec } from './docs/openapi';
import { errorHandlerMiddleware } from './middleware/errorHandler';
import { localeMiddleware } from './middleware/locale';
import { notFoundMiddleware } from './middleware/notFound';
import { requestIdMiddleware } from './middleware/requestId';
import { apiV1Router } from './routes';

export function createApp(): express.Express {
  const app = express();
  app.set('trust proxy', getTrustProxySetting());
  const openApiYaml = YAML.stringify(openApiSpec);
  const publicDir = resolve(process.cwd(), 'public');

  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'", "'unsafe-inline'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          imgSrc: ["'self'", 'data:', 'https:'],
        },
      },
    })
  );
  app.use(cors());
  app.use(requestIdMiddleware);
  app.use(localeMiddleware);
  app.use(express.json({ limit: '1mb' }));

  const landingPagePath = resolve(publicDir, 'landing.html');

  app.get('/landing', (_req, res) => {
    res.status(200).sendFile(landingPagePath);
  });

  app.get('/', (req, res) => {
    if (req.accepts(['html', 'json']) === 'html') {
      res.status(200).sendFile(landingPagePath);
      return;
    }

    res.status(200).json({
      success: true,
      message: req.t('health.ok'),
      data: {
        service: 'cloudkitchenx-api',
        version: 'v1',
        locale: req.locale,
        ui: {
          landing: '/',
          dashboard: '/ui',
          swaggerDocs: '/docs',
          openApiJson: '/openapi.json',
          openApiYaml: '/openapi.yaml',
        },
        endpoints: {
          health: '/api/v1/health?checkDb=true',
          login: 'POST /api/v1/auth/login',
          refresh: 'POST /api/v1/auth/refresh',
          me: 'GET /api/v1/auth/me',
          outlet: 'GET /api/v1/outlet/me',
          staff: '/api/v1/staff',
          categories: '/api/v1/categories',
          menuItems: '/api/v1/menu-items',
          orders: '/api/v1/orders',
          inventory: '/api/v1/inventory',
        },
      },
      meta: {
        requestId: req.requestId,
      },
    });
  });

  app.get('/openapi.json', (_req, res) => {
    res.status(200).json(openApiSpec);
  });

  app.get('/openapi.yaml', (_req, res) => {
    res.status(200).type('application/yaml; charset=utf-8').send(openApiYaml);
  });

  app.use(
    '/docs',
    swaggerUi.serve,
    swaggerUi.setup(openApiSpec, {
      customSiteTitle: 'CloudKitchenX API Docs',
    })
  );

  app.use('/ui', express.static(publicDir));

  app.use('/api/v1', apiV1Router);

  app.use(notFoundMiddleware);
  app.use(errorHandlerMiddleware);

  return app;
}
