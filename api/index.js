'use strict';

const express = require('express');
const { createApp } = require('../dist/app');
const { getTrustProxySetting } = require('../dist/config/env');
const { connectDatabase } = require('../dist/db/connection');

const app = express();
app.set('trust proxy', getTrustProxySetting());

const innerApp = createApp();

app.use(async (_req, _res, next) => {
  try {
    await connectDatabase();
  } catch (err) {
    console.error('MongoDB connection warning:', err instanceof Error ? err.message : String(err));
  }
  next();
});

app.use(innerApp);

module.exports = app;
