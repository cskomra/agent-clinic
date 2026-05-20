import { describe, expect, it } from 'vitest';

import { renderDashboardShell } from '../../src/ui/dashboard/shell';

describe('Dashboard shell', () => {
  it('renders a shell for agents and staff', () => {
    const html = renderDashboardShell({
      title: 'AgentClinic Dashboard',
      role: 'staff',
      metrics: [
        { label: 'Active Agents', value: '12' },
        { label: 'Today Appointments', value: '8' },
      ],
    });

    expect(html).toContain('AgentClinic Dashboard');
    expect(html).toContain('staff');
    expect(html).toContain('Active Agents');
    expect(html).toContain('Today Appointments');
  });

  it('includes accessibility landmarks for main dashboard regions', () => {
    const html = renderDashboardShell({
      title: 'AgentClinic Dashboard',
      role: 'agent',
      metrics: [],
    });

    expect(html).toContain('role="navigation"');
    expect(html).toContain('role="main"');
    expect(html).toContain('aria-label="Dashboard navigation"');
  });

  it('marks the current navigation item for the active route', () => {
    const html = renderDashboardShell({
      title: 'AgentClinic Dashboard',
      role: 'staff',
      currentPath: '/records',
      metrics: [],
    });

    expect(html).toContain('aria-current="page"');
    expect(html).toContain('<a href="/records" aria-current="page">Records</a>');
  });
});
