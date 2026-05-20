import { beforeEach, describe, expect, it } from 'vitest';

import {
  createStaffRecordsUIModel,
  deleteStaffFromUI,
  submitCreateStaffForm,
  submitUpdateStaffForm,
} from '../../src/ui/records/staff';

describe('Staff records UI interactions', () => {
  let model: ReturnType<typeof createStaffRecordsUIModel>;

  beforeEach(() => {
    model = createStaffRecordsUIModel();
  });

  it('creates a staff record via UI submit flow', () => {
    const created = submitCreateStaffForm(model, {
      name: 'Dr. Kline',
      role: 'therapist',
    });

    expect(created.role).toBe('therapist');
    expect(model.items).toHaveLength(1);
  });

  it('updates a staff record via UI submit flow', () => {
    const created = submitCreateStaffForm(model, {
      name: 'Dr. Kline',
      role: 'therapist',
    });

    const updated = submitUpdateStaffForm(model, created.id, { role: 'lead-therapist' });

    expect(updated.role).toBe('lead-therapist');
  });

  it('keeps the staff role when only the name changes', () => {
    const created = submitCreateStaffForm(model, {
      name: 'Dr. Kline',
      role: 'therapist',
    });

    const updated = submitUpdateStaffForm(model, created.id, { name: 'Dr. Kline II' });

    expect(updated.name).toBe('Dr. Kline II');
    expect(updated.role).toBe('therapist');
  });

  it('deletes a staff record via UI action', () => {
    const created = submitCreateStaffForm(model, {
      name: 'Dr. Kline',
      role: 'therapist',
    });

    deleteStaffFromUI(model, created.id);

    expect(model.items).toHaveLength(0);
  });
});
