import { beforeEach, describe, expect, it } from 'vitest';

import {
  createAppointmentsRecordsUIModel,
  deleteAppointmentFromUI,
  submitCreateAppointmentForm,
  submitUpdateAppointmentForm,
} from '../../src/ui/records/appointments';

describe('Appointments records UI interactions', () => {
  let model: ReturnType<typeof createAppointmentsRecordsUIModel>;

  beforeEach(() => {
    model = createAppointmentsRecordsUIModel();
  });

  it('creates an appointment via UI submit flow', () => {
    const created = submitCreateAppointmentForm(model, {
      agentId: 1,
      staffId: 1,
      startsAt: '2026-05-20T09:00:00.000Z',
      notes: 'Initial intake',
    });

    expect(created.notes).toBe('Initial intake');
    expect(model.items).toHaveLength(1);
  });

  it('updates an appointment via UI submit flow', () => {
    const created = submitCreateAppointmentForm(model, {
      agentId: 1,
      staffId: 1,
      startsAt: '2026-05-20T09:00:00.000Z',
      notes: 'Initial intake',
    });

    const updated = submitUpdateAppointmentForm(model, created.id, { notes: 'Updated intake' });

    expect(updated.notes).toBe('Updated intake');
  });

  it('keeps appointment notes when only the start time changes', () => {
    const created = submitCreateAppointmentForm(model, {
      agentId: 1,
      staffId: 1,
      startsAt: '2026-05-20T09:00:00.000Z',
      notes: 'Initial intake',
    });

    const updated = submitUpdateAppointmentForm(model, created.id, {
      startsAt: '2026-05-20T10:00:00.000Z',
    });

    expect(updated.startsAt).toBe('2026-05-20T10:00:00.000Z');
    expect(updated.notes).toBe('Initial intake');
  });

  it('deletes an appointment via UI action', () => {
    const created = submitCreateAppointmentForm(model, {
      agentId: 1,
      staffId: 1,
      startsAt: '2026-05-20T09:00:00.000Z',
      notes: 'Initial intake',
    });

    deleteAppointmentFromUI(model, created.id);

    expect(model.items).toHaveLength(0);
  });
});
