import mongoose from 'mongoose';
import { env } from '../config/env';

let connectionPromise: Promise<typeof mongoose> | null = null;

export async function connectDatabase(uri: string = env.MONGODB_URI): Promise<typeof mongoose> {
  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
      autoIndex: false,
    });
  }

  try {
    return await connectionPromise;
  } catch (err) {
    connectionPromise = null;
    throw err;
  }
}

export async function disconnectDatabase(): Promise<void> {
  connectionPromise = null;
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}

export async function checkDatabaseConnection(): Promise<boolean> {
  try {
    if (mongoose.connection.readyState !== 1) {
      await connectDatabase();
    }
    const db = mongoose.connection.db;
    if (!db) {
      return false;
    }
    await db.admin().command({ ping: 1 });
    return true;
  } catch {
    return false;
  }
}
