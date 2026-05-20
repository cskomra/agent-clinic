import { pendingRouteHandler } from './booking.routes';

interface StaffRouter {
  get(path: string, handler: (...args: unknown[]) => unknown): void;
  post(path: string, handler: (...args: unknown[]) => unknown): void;
  patch(path: string, handler: (...args: unknown[]) => unknown): void;
  delete(path: string, handler: (...args: unknown[]) => unknown): void;
}

export function registerStaffRoutes(router: StaffRouter): void {
  router.post('/records/staff', pendingRouteHandler);
  router.get('/records/staff', pendingRouteHandler);
  router.patch('/records/staff/:id', pendingRouteHandler);
  router.delete('/records/staff/:id', pendingRouteHandler);
}
