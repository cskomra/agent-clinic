import { describe, expect, it, vi } from 'vitest';

async function loadAppModule() {
  const logSpy = vi.spyOn(console, 'log').mockImplementation(() => undefined);
  const module = await import('../../src/index');
  logSpy.mockRestore();
  return module as Record<string, unknown>;
}

describe('main operational flows', () => {
  it('loads the dashboard flow harness for agents and staff', async () => {
    const app = await loadAppModule();

    expect(app).toHaveProperty('createMainOperationalFlowHarness');
  });

  it('supports booking create and edit flows from a single harness', async () => {
    const app = await loadAppModule();

    expect(app).toHaveProperty('createMainOperationalFlowHarness');

    const createMainOperationalFlowHarness = app.createMainOperationalFlowHarness as
      | undefined
      | ((input: {
          role: 'agent' | 'staff';
          dashboardPath: string;
          bookingSeed: Array<{ agentId: number; staffId: number; startsAt: string; notes: string }>;
          recordsSeed: {
            agents: Array<{ id: number; name: string; status: string }>;
            staff: Array<{ id: number; name: string; role: string }>;
            appointments: Array<{
              id: number;
              agentId: number;
              staffId: number;
              startsAt: string;
              notes: string;
            }>;
          };
        }) => {
          renderDashboard(): string;
          createBooking(input: { agentId: number; staffId: number; startsAt: string; notes: string }): string;
          updateBooking(
            id: number,
            input: { agentId?: number; staffId?: number; startsAt?: string; notes?: string },
          ): string;
        });

    const harness = createMainOperationalFlowHarness?.({
      role: 'staff',
      dashboardPath: '/dashboard',
      bookingSeed: [{ agentId: 1, staffId: 1, startsAt: '2026-05-20T09:00:00Z', notes: 'Initial visit' }],
      recordsSeed: {
        agents: [{ id: 1, name: 'Agent Nova', status: 'stable' }],
        staff: [{ id: 1, name: 'Dr. Vale', role: 'therapist' }],
        appointments: [{ id: 1, agentId: 1, staffId: 1, startsAt: '2026-05-20T09:00:00Z', notes: 'Initial visit' }],
      },
    });

    expect(harness?.renderDashboard()).toContain('Booking');
    expect(
      harness?.createBooking({
        agentId: 1,
        staffId: 1,
        startsAt: '2026-05-21T10:00:00Z',
        notes: 'Follow-up',
      }),
    ).toContain('Follow-up');
    expect(
      harness?.updateBooking(1, {
        notes: 'Updated follow-up',
      }),
    ).toContain('Updated follow-up');
  });

  it('supports records CRUD from the same end-to-end harness', async () => {
    const app = await loadAppModule();

    expect(app).toHaveProperty('createMainOperationalFlowHarness');

    const createMainOperationalFlowHarness = app.createMainOperationalFlowHarness as
      | undefined
      | ((input: {
          role: 'agent' | 'staff';
          dashboardPath: string;
          bookingSeed: Array<{ agentId: number; staffId: number; startsAt: string; notes: string }>;
          recordsSeed: {
            agents: Array<{ id: number; name: string; status: string }>;
            staff: Array<{ id: number; name: string; role: string }>;
            appointments: Array<{
              id: number;
              agentId: number;
              staffId: number;
              startsAt: string;
              notes: string;
            }>;
          };
        }) => {
          createAgent(input: { name: string; status: string }): string;
          updateStaff(id: number, input: { name?: string; role?: string }): string;
          deleteAppointment(id: number): string;
        });

    const harness = createMainOperationalFlowHarness?.({
      role: 'agent',
      dashboardPath: '/records',
      bookingSeed: [],
      recordsSeed: {
        agents: [{ id: 1, name: 'Agent Nova', status: 'stable' }],
        staff: [{ id: 1, name: 'Dr. Vale', role: 'therapist' }],
        appointments: [{ id: 1, agentId: 1, staffId: 1, startsAt: '2026-05-20T09:00:00Z', notes: 'Initial visit' }],
      },
    });

    expect(harness?.createAgent({ name: 'Agent Ember', status: 'recovering' })).toContain('Agent Ember');
    expect(harness?.updateStaff(1, { role: 'psychiatrist' })).toContain('psychiatrist');
    expect(harness?.deleteAppointment(1)).toContain('deleted');
  });
});
