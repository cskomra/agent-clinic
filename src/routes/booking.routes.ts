interface BookingRouter {
  get(path: string, handler: (...args: unknown[]) => unknown): void;
  post(path: string, handler: (...args: unknown[]) => unknown): void;
  patch(path: string, handler: (...args: unknown[]) => unknown): void;
}

const notImplementedHandler = (): void => {
  throw new Error('Route handler wiring is pending framework integration.');
};

export function registerBookingRoutes(router: BookingRouter): void {
  router.post('/bookings', notImplementedHandler);
  router.get('/bookings', notImplementedHandler);
  router.patch('/bookings/:id', notImplementedHandler);
}
