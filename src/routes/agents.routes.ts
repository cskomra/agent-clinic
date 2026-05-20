import { pendingRouteHandler } from './booking.routes';

interface AgentsRouter {
  get(path: string, handler: (...args: unknown[]) => unknown): void;
  post(path: string, handler: (...args: unknown[]) => unknown): void;
  patch(path: string, handler: (...args: unknown[]) => unknown): void;
  delete(path: string, handler: (...args: unknown[]) => unknown): void;
}

export function registerAgentsRoutes(router: AgentsRouter): void {
  router.post('/records/agents', pendingRouteHandler);
  router.get('/records/agents', pendingRouteHandler);
  router.patch('/records/agents/:id', pendingRouteHandler);
  router.delete('/records/agents/:id', pendingRouteHandler);
}
