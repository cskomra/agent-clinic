interface BookingRouter {
  get(path: string, handler: (...args: unknown[]) => unknown): void;
  post(path: string, handler: (...args: unknown[]) => unknown): void;
  patch(path: string, handler: (...args: unknown[]) => unknown): void;
}

export const pendingRouteHandler = (): void => {
  throw new Error('Route handler wiring is pending framework integration.');
};

export function registerBookingRoutes(router: BookingRouter): void {
  router.post('/bookings', pendingRouteHandler);
  router.get('/bookings', pendingRouteHandler);
  router.patch('/bookings/:id', pendingRouteHandler);
}
