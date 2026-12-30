import { connectDatabase, disconnectDatabase } from './connection';
import { migrations } from './migrations';

const MIGRATIONS_COLLECTION = '_migrations';

interface AppliedMigrationDoc {
  id: string;
  description: string;
  appliedAt: Date;
}

async function run(): Promise<void> {
  const command = process.argv[2] ?? 'up';
  const mongooseInstance = await connectDatabase();
  const db = mongooseInstance.connection.db;

  if (!db) {
    throw new Error('MongoDB connection is not initialized.');
  }

  const trackingCol = db.collection<AppliedMigrationDoc>(MIGRATIONS_COLLECTION);
  await trackingCol.createIndex({ id: 1 }, { unique: true, name: 'migrations_id_unique' });

  const appliedDocs = await trackingCol.find({}).sort({ appliedAt: 1 }).toArray();
  const appliedIds = new Set(appliedDocs.map((d) => d.id));

  if (command === 'status') {
    for (const m of migrations) {
      const state = appliedIds.has(m.id) ? 'APPLIED' : 'PENDING';
      console.log(`[${state}] ${m.id} - ${m.description}`);
    }
    return;
  }

  if (command === 'up') {
    let appliedCount = 0;
    for (const m of migrations) {
      if (appliedIds.has(m.id)) {
        continue;
      }
      console.log(`Applying migration ${m.id}...`);
      await m.up(db);
      await trackingCol.insertOne({
        id: m.id,
        description: m.description,
        appliedAt: new Date(),
      });
      console.log(`Applied ${m.id}`);
      appliedCount += 1;
    }
    if (appliedCount === 0) {
      console.log('All migrations are already up to date.');
    }
    return;
  }

  if (command === 'down') {
    const lastApplied = appliedDocs[appliedDocs.length - 1];
    if (!lastApplied) {
      console.log('No applied migrations to roll back.');
      return;
    }
    const target = migrations.find((m) => m.id === lastApplied.id);
    if (!target) {
      throw new Error(`Migration definition not found for ${lastApplied.id}`);
    }
    console.log(`Rolling back migration ${target.id}...`);
    await target.down(db);
    await trackingCol.deleteOne({ id: target.id });
    console.log(`Rolled back ${target.id}`);
    return;
  }

  throw new Error(`Unknown migration command "${command}". Use "up", "down", or "status".`);
}

run()
  .catch((err) => {
    console.error('Migration failed:', err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await disconnectDatabase();
  });
