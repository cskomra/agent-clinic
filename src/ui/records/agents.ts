export interface AgentUIItem {
  id: number;
  name: string;
  status: string;
}

export interface AgentsRecordsUIModel {
  items: AgentUIItem[];
  nextId: number;
}

export interface CreateAgentFormValues {
  name: string;
  status: string;
}

export interface UpdateAgentFormValues {
  name?: string;
  status?: string;
}

export function createAgentsRecordsUIModel(): AgentsRecordsUIModel {
  return {
    items: [],
    nextId: 1,
  };
}

export function submitCreateAgentForm(
  model: AgentsRecordsUIModel,
  values: CreateAgentFormValues,
): AgentUIItem {
  const created: AgentUIItem = {
    id: model.nextId,
    name: values.name,
    status: values.status,
  };

  model.nextId += 1;
  model.items.push(created);
  return created;
}

export function submitUpdateAgentForm(
  model: AgentsRecordsUIModel,
  id: number,
  values: UpdateAgentFormValues,
): AgentUIItem {
  const index = model.items.findIndex((item) => item.id === id);
  const current = model.items[index];
  const updated: AgentUIItem = {
    id,
    name: values.name ?? current.name,
    status: values.status ?? current.status,
  };

  model.items[index] = updated;
  return updated;
}

export function deleteAgentFromUI(model: AgentsRecordsUIModel, id: number): void {
  model.items = model.items.filter((item) => item.id !== id);
}
