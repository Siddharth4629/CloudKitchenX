import { createApp } from './app';
import { env } from './config/env';
import { connectDatabase, disconnectDatabase } from './db/connection';

async function bootstrap(): Promise<void> {
  try {
    await connectDatabase();
    console.log('Connected to MongoDB');
  } catch (err) {
    console.warn('MongoDB unavailable at startup (API will still serve /health):', (err as Error).message);
  }

  const app = createApp();
  const server = app.listen(env.PORT, () => {
    console.log(`CloudKitchenX API listening on http://localhost:${env.PORT} (${env.NODE_ENV})`);
  });

  async function shutdown(signal: string): Promise<void> {
    console.log(`Received ${signal}. Closing server and database connections...`);
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  }

  process.on('SIGINT', () => void shutdown('SIGINT'));
  process.on('SIGTERM', () => void shutdown('SIGTERM'));
}

void bootstrap();
