import { beforeEach, describe, expect, it } from 'vitest';

import {
  createAgentsRecordsUIModel,
  deleteAgentFromUI,
  submitCreateAgentForm,
  submitUpdateAgentForm,
} from '../../src/ui/records/agents';

describe('Agents records UI interactions', () => {
  let model: ReturnType<typeof createAgentsRecordsUIModel>;

  beforeEach(() => {
    model = createAgentsRecordsUIModel();
  });

  it('creates an agent via UI submit flow', () => {
    const created = submitCreateAgentForm(model, {
      name: 'Agent Nova',
      status: 'recovering',
    });

    expect(created.name).toBe('Agent Nova');
    expect(model.items).toHaveLength(1);
  });

  it('updates an agent via UI submit flow', () => {
    const created = submitCreateAgentForm(model, {
      name: 'Agent Nova',
      status: 'recovering',
    });

    const updated = submitUpdateAgentForm(model, created.id, { status: 'stable' });

    expect(updated.status).toBe('stable');
  });

  it('keeps the agent status when only the name changes', () => {
    const created = submitCreateAgentForm(model, {
      name: 'Agent Nova',
      status: 'recovering',
    });

    const updated = submitUpdateAgentForm(model, created.id, { name: 'Agent Nova Prime' });

    expect(updated.name).toBe('Agent Nova Prime');
    expect(updated.status).toBe('recovering');
  });

  it('deletes an agent via UI action', () => {
    const created = submitCreateAgentForm(model, {
      name: 'Agent Nova',
      status: 'recovering',
    });

    deleteAgentFromUI(model, created.id);

    expect(model.items).toHaveLength(0);
  });
});
