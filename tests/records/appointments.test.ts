import { beforeEach, describe, expect, it } from 'vitest';

import { createTestDatabase, initializeSchema } from '../../src/db/schema';
import { AgentsRepository } from '../../src/repositories/agents.repository';
import { StaffRepository } from '../../src/repositories/staff.repository';
import { AppointmentsService } from '../../src/services/appointments.service';
import { registerAppointmentsRoutes } from '../../src/routes/appointments.routes';

interface FakeRoute {
  method: 'get' | 'post' | 'patch' | 'delete';
  path: string;
  handler: unknown;
}

class FakeRouter {
  public readonly routes: FakeRoute[] = [];

  public get(path: string, handler: unknown): void {
    this.routes.push({ method: 'get', path, handler });
  }

  public post(path: string, handler: unknown): void {
    this.routes.push({ method: 'post', path, handler });
  }

  public patch(path: string, handler: unknown): void {
    this.routes.push({ method: 'patch', path, handler });
  }

  public delete(path: string, handler: unknown): void {
    this.routes.push({ method: 'delete', path, handler });
  }
}

describe('Appointments records API', () => {
  it('registers appointment CRUD routes', () => {
    const router = new FakeRouter();

    registerAppointmentsRoutes(router);

    expect(router.routes).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ method: 'post', path: '/records/appointments' }),
        expect.objectContaining({ method: 'get', path: '/records/appointments' }),
        expect.objectContaining({ method: 'patch', path: '/records/appointments/:id' }),
        expect.objectContaining({ method: 'delete', path: '/records/appointments/:id' }),
      ]),
    );
  });

  describe('AppointmentsService', () => {
    let service: AppointmentsService;
    let agentsRepository: AgentsRepository;
    let staffRepository: StaffRepository;

    beforeEach(async () => {
      const db = await createTestDatabase();
      await initializeSchema(db);

      service = new AppointmentsService(db);
      agentsRepository = new AgentsRepository(db);
      staffRepository = new StaffRepository(db);
    });

    it('creates and lists appointments', async () => {
      const agent = await agentsRepository.create({ name: 'Agent Nova', status: 'recovering' });
      const staff = await staffRepository.create({ name: 'Dr. Kline', role: 'therapist' });

      await service.createAppointment({
        agentId: agent.id,
        staffId: staff.id,
        startsAt: '2026-05-20T09:00:00.000Z',
        notes: 'Initial intake',
      });

      const records = await service.listAppointments();
      expect(records).toHaveLength(1);
    });

    it('updates and deletes appointments', async () => {
      const agent = await agentsRepository.create({ name: 'Agent Nova', status: 'recovering' });
      const staff = await staffRepository.create({ name: 'Dr. Kline', role: 'therapist' });

      const created = await service.createAppointment({
        agentId: agent.id,
        staffId: staff.id,
        startsAt: '2026-05-20T09:00:00.000Z',
        notes: 'Initial intake',
      });

      const updated = await service.updateAppointment(created.id, {
        notes: 'Updated intake',
      });
      expect(updated.notes).toBe('Updated intake');

      await service.deleteAppointment(created.id);
      const records = await service.listAppointments();
      expect(records).toHaveLength(0);
    });
  });
});
