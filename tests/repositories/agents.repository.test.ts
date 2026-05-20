import { beforeEach, describe, expect, it } from 'vitest';

import { createTestDatabase, initializeSchema } from '../../src/db/schema';
import { AgentsRepository } from '../../src/repositories/agents.repository';

describe('AgentsRepository', () => {
  let repository: AgentsRepository;

  beforeEach(async () => {
    const db = await createTestDatabase();
    await initializeSchema(db);
    repository = new AgentsRepository(db);
  });

  it('creates and retrieves an agent record', async () => {
    const created = await repository.create({
      name: 'Agent Nova',
      status: 'recovering',
    });

    const loaded = await repository.getById(created.id);

    expect(loaded).toEqual(created);
  });

  it('updates an existing agent record', async () => {
    const created = await repository.create({
      name: 'Agent Nova',
      status: 'recovering',
    });

    const updated = await repository.update(created.id, {
      status: 'stable',
    });

    expect(updated.status).toBe('stable');
  });

  it('updates agent name while preserving status', async () => {
    const created = await repository.create({
      name: 'Agent Nova',
      status: 'recovering',
    });

    const updated = await repository.update(created.id, {
      name: 'Agent Nova Prime',
    });

    expect(updated.name).toBe('Agent Nova Prime');
    expect(updated.status).toBe('recovering');
  });

  it('deletes an agent record', async () => {
    const created = await repository.create({
      name: 'Agent Nova',
      status: 'recovering',
    });

    await repository.delete(created.id);

    const loaded = await repository.getById(created.id);
    expect(loaded).toBeNull();
  });

  it('returns null for unknown agent id', async () => {
    const loaded = await repository.getById(9999);
    expect(loaded).toBeNull();
  });
});
