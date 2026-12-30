import { migration001InitialSchemaAndIndexes } from './001_initial_schema_and_indexes';
import { Migration } from './types';

export const migrations: Migration[] = [migration001InitialSchemaAndIndexes];
