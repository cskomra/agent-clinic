import { beforeEach, describe, expect, it } from 'vitest';

import { createTestDatabase, initializeSchema } from '../../src/db/schema';
import { AgentsRepository } from '../../src/repositories/agents.repository';
import { AppointmentsRepository } from '../../src/repositories/appointments.repository';
import { StaffRepository } from '../../src/repositories/staff.repository';

describe('AppointmentsRepository', () => {
  let agentsRepository: AgentsRepository;
  let staffRepository: StaffRepository;
  let appointmentsRepository: AppointmentsRepository;

  beforeEach(async () => {
    const db = await createTestDatabase();
    await initializeSchema(db);

    agentsRepository = new AgentsRepository(db);
    staffRepository = new StaffRepository(db);
    appointmentsRepository = new AppointmentsRepository(db);
  });

  it('creates and retrieves an appointment with valid references', async () => {
    const agent = await agentsRepository.create({
      name: 'Agent Nova',
      status: 'recovering',
    });
    const staff = await staffRepository.create({
      name: 'Dr. Kline',
      role: 'therapist',
    });

    const created = await appointmentsRepository.create({
      agentId: agent.id,
      staffId: staff.id,
      startsAt: '2026-05-20T09:00:00.000Z',
      notes: 'Initial recovery session',
    });

    const loaded = await appointmentsRepository.getById(created.id);

    expect(loaded).toEqual(created);
  });

  it('rejects appointments with invalid agent references', async () => {
    const staff = await staffRepository.create({
      name: 'Dr. Kline',
      role: 'therapist',
    });

    await expect(
      appointmentsRepository.create({
        agentId: 999,
        staffId: staff.id,
        startsAt: '2026-05-20T09:00:00.000Z',
        notes: 'Invalid agent reference test',
      }),
    ).rejects.toThrow();
  });

  it('updates and deletes appointment records', async () => {
    const agent = await agentsRepository.create({
      name: 'Agent Nova',
      status: 'recovering',
    });
    const staff = await staffRepository.create({
      name: 'Dr. Kline',
      role: 'therapist',
    });

    const created = await appointmentsRepository.create({
      agentId: agent.id,
      staffId: staff.id,
      startsAt: '2026-05-20T09:00:00.000Z',
      notes: 'Initial recovery session',
    });

    const updated = await appointmentsRepository.update(created.id, {
      notes: 'Updated care plan',
    });
    expect(updated.notes).toBe('Updated care plan');

    await appointmentsRepository.delete(created.id);
    const loaded = await appointmentsRepository.getById(created.id);
    expect(loaded).toBeNull();
  });
});
