import { createCrudModel, createCrudItem, deleteCrudItem, updateCrudItem } from './shared';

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
  return createCrudModel<AgentUIItem>();
}

export function submitCreateAgentForm(
  model: AgentsRecordsUIModel,
  values: CreateAgentFormValues,
): AgentUIItem {
  return createCrudItem(model, (id) => ({
    id,
    name: values.name,
    status: values.status,
  }));
}

export function submitUpdateAgentForm(
  model: AgentsRecordsUIModel,
  id: number,
  values: UpdateAgentFormValues,
): AgentUIItem {
  return updateCrudItem(model, id, (current) => ({
    id,
    name: values.name ?? current.name,
    status: values.status ?? current.status,
  }));
}

export function deleteAgentFromUI(model: AgentsRecordsUIModel, id: number): void {
  deleteCrudItem(model, id);
}
