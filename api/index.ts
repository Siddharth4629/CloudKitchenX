import express from 'express';
import { createApp } from '../src/app';
import { getTrustProxySetting } from '../src/config/env';
import { connectDatabase } from '../src/db/connection';

const app = express();
app.set('trust proxy', getTrustProxySetting());

const innerApp = createApp();

app.use(async (_req, _res, next) => {
  try {
    await connectDatabase();
  } catch (err) {
    console.error('MongoDB connection warning:', (err as Error).message);
  }
  next();
});

app.use(innerApp);

export default app;
