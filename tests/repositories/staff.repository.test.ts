import { beforeEach, describe, expect, it } from 'vitest';

import { createTestDatabase, initializeSchema } from '../../src/db/schema';
import { StaffRepository } from '../../src/repositories/staff.repository';

describe('StaffRepository', () => {
  let repository: StaffRepository;

  beforeEach(async () => {
    const db = await createTestDatabase();
    await initializeSchema(db);
    repository = new StaffRepository(db);
  });

  it('creates and retrieves a staff record', async () => {
    const created = await repository.create({
      name: 'Dr. Kline',
      role: 'therapist',
    });

    const loaded = await repository.getById(created.id);

    expect(loaded).toEqual(created);
  });

  it('updates an existing staff record', async () => {
    const created = await repository.create({
      name: 'Dr. Kline',
      role: 'therapist',
    });

    const updated = await repository.update(created.id, {
      role: 'lead-therapist',
    });

    expect(updated.role).toBe('lead-therapist');
  });

  it('deletes a staff record', async () => {
    const created = await repository.create({
      name: 'Dr. Kline',
      role: 'therapist',
    });

    await repository.delete(created.id);

    const loaded = await repository.getById(created.id);
    expect(loaded).toBeNull();
  });
});
