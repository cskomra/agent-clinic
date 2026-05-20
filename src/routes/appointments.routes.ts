import { pendingRouteHandler } from './booking.routes';

interface AppointmentsRouter {
  get(path: string, handler: (...args: unknown[]) => unknown): void;
  post(path: string, handler: (...args: unknown[]) => unknown): void;
  patch(path: string, handler: (...args: unknown[]) => unknown): void;
  delete(path: string, handler: (...args: unknown[]) => unknown): void;
}

export function registerAppointmentsRoutes(router: AppointmentsRouter): void {
  router.post('/records/appointments', pendingRouteHandler);
  router.get('/records/appointments', pendingRouteHandler);
  router.patch('/records/appointments/:id', pendingRouteHandler);
  router.delete('/records/appointments/:id', pendingRouteHandler);
}
