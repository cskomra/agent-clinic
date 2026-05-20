import { beforeEach, describe, expect, it } from 'vitest';

import { createTestDatabase, initializeSchema } from '../../src/db/schema';
import { StaffService } from '../../src/services/staff.service';
import { registerStaffRoutes } from '../../src/routes/staff.routes';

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

describe('Staff records API', () => {
  it('registers staff CRUD routes', () => {
    const router = new FakeRouter();

    registerStaffRoutes(router);

    expect(router.routes).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ method: 'post', path: '/records/staff' }),
        expect.objectContaining({ method: 'get', path: '/records/staff' }),
        expect.objectContaining({ method: 'patch', path: '/records/staff/:id' }),
        expect.objectContaining({ method: 'delete', path: '/records/staff/:id' }),
      ]),
    );
  });

  describe('StaffService', () => {
    let service: StaffService;

    beforeEach(async () => {
      const db = await createTestDatabase();
      await initializeSchema(db);
      service = new StaffService(db);
    });

    it('creates and lists staff records', async () => {
      await service.createStaff({ name: 'Dr. Kline', role: 'therapist' });

      const records = await service.listStaff();
      expect(records).toHaveLength(1);
    });

    it('updates and deletes staff records', async () => {
      const created = await service.createStaff({ name: 'Dr. Kline', role: 'therapist' });

      const updated = await service.updateStaff(created.id, { role: 'lead-therapist' });
      expect(updated.role).toBe('lead-therapist');

      await service.deleteStaff(created.id);
      const records = await service.listStaff();
      expect(records).toHaveLength(0);
    });
  });
});
