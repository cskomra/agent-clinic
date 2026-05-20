import { describe, expect, it } from 'vitest';

import { createNavigationModel, resolveNavigationPath } from '../../src/ui/navigation/model';

describe('Dashboard navigation', () => {
  it('builds navigation items for dashboard, booking, and records', () => {
    const nav = createNavigationModel('/dashboard');

    expect(nav.items).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ key: 'dashboard', path: '/dashboard' }),
        expect.objectContaining({ key: 'booking', path: '/booking' }),
        expect.objectContaining({ key: 'records', path: '/records' }),
      ]),
    );
  });

  it('marks the active item based on current route', () => {
    const nav = createNavigationModel('/records');
    const active = nav.items.find((item) => item.isActive);

    expect(active?.key).toBe('records');
  });

  it('resolves known route keys to target paths', () => {
    expect(resolveNavigationPath('dashboard')).toBe('/dashboard');
    expect(resolveNavigationPath('booking')).toBe('/booking');
    expect(resolveNavigationPath('records')).toBe('/records');
  });
});
