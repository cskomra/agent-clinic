import { beforeEach, describe, expect, it } from 'vitest';

import { createTestDatabase, initializeSchema } from '../../src/db/schema';
import { registerAgentsRoutes } from '../../src/routes/agents.routes';
import { AgentsService } from '../../src/services/agents.service';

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

describe('Agents records API', () => {
  it('registers agents CRUD routes', () => {
    const router = new FakeRouter();

    registerAgentsRoutes(router);

    expect(router.routes).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ method: 'post', path: '/records/agents' }),
        expect.objectContaining({ method: 'get', path: '/records/agents' }),
        expect.objectContaining({ method: 'patch', path: '/records/agents/:id' }),
        expect.objectContaining({ method: 'delete', path: '/records/agents/:id' }),
      ]),
    );
  });

  describe('AgentsService', () => {
    let service: AgentsService;

    beforeEach(async () => {
      const db = await createTestDatabase();
      await initializeSchema(db);
      service = new AgentsService(db);
    });

    it('creates and lists agents', async () => {
      await service.createAgent({ name: 'Agent Nova', status: 'recovering' });

      const agents = await service.listAgents();
      expect(agents).toHaveLength(1);
    });

    it('updates and deletes agents', async () => {
      const created = await service.createAgent({ name: 'Agent Nova', status: 'recovering' });

      const updated = await service.updateAgent(created.id, { status: 'stable' });
      expect(updated.status).toBe('stable');

      await service.deleteAgent(created.id);
      const agents = await service.listAgents();
      expect(agents).toHaveLength(0);
    });
  });
});
