import { describe, expect, it } from 'vitest';

import { registerBookingRoutes } from '../../src/routes/booking.routes';

interface FakeRoute {
  method: 'get' | 'post' | 'patch';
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
}

describe('registerBookingRoutes', () => {
  it('registers create, list, and update booking routes', () => {
    const router = new FakeRouter();

    registerBookingRoutes(router);

    expect(router.routes).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ method: 'post', path: '/bookings' }),
        expect.objectContaining({ method: 'get', path: '/bookings' }),
        expect.objectContaining({ method: 'patch', path: '/bookings/:id' }),
      ]),
    );
  });

  it('registers callable handlers for each route', () => {
    const router = new FakeRouter();

    registerBookingRoutes(router);

    for (const route of router.routes) {
      expect(typeof route.handler).toBe('function');
    }
  });

  it('uses placeholder handlers that throw until framework integration', () => {
    const router = new FakeRouter();

    registerBookingRoutes(router);

    for (const route of router.routes) {
      const handler = route.handler as () => void;
      expect(() => handler()).toThrow('Route handler wiring is pending framework integration.');
    }
  });
});
