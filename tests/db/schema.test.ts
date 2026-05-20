import { describe, expect, it } from 'vitest';

import { createTestDatabase, initializeSchema } from '../../src/db/schema';

describe('schema', () => {
  it('creates required tables for main operational flows', async () => {
    const db = await createTestDatabase();

    await initializeSchema(db);

    const tables = await db
      .prepare("SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name")
      .all();

    const tableNames = tables.map((row: { name: string }) => row.name);
    expect(tableNames).toEqual(expect.arrayContaining(['agents', 'appointments', 'staff']));
  });
});
