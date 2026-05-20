import { createCrudModel, createCrudItem, deleteCrudItem, updateCrudItem } from './shared';

export interface StaffUIItem {
  id: number;
  name: string;
  role: string;
}

export interface StaffRecordsUIModel {
  items: StaffUIItem[];
  nextId: number;
}

export interface CreateStaffFormValues {
  name: string;
  role: string;
}

export interface UpdateStaffFormValues {
  name?: string;
  role?: string;
}

export function createStaffRecordsUIModel(): StaffRecordsUIModel {
  return createCrudModel<StaffUIItem>();
}

export function submitCreateStaffForm(
  model: StaffRecordsUIModel,
  values: CreateStaffFormValues,
): StaffUIItem {
  return createCrudItem(model, (id) => ({
    id,
    name: values.name,
    role: values.role,
  }));
}

export function submitUpdateStaffForm(
  model: StaffRecordsUIModel,
  id: number,
  values: UpdateStaffFormValues,
): StaffUIItem {
  return updateCrudItem(model, id, (current) => ({
    id,
    name: values.name ?? current.name,
    role: values.role ?? current.role,
  }));
}

export function deleteStaffFromUI(model: StaffRecordsUIModel, id: number): void {
  deleteCrudItem(model, id);
}
