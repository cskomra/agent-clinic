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
  return {
    items: [],
    nextId: 1,
  };
}

export function submitCreateStaffForm(
  model: StaffRecordsUIModel,
  values: CreateStaffFormValues,
): StaffUIItem {
  const created: StaffUIItem = {
    id: model.nextId,
    name: values.name,
    role: values.role,
  };

  model.nextId += 1;
  model.items.push(created);
  return created;
}

export function submitUpdateStaffForm(
  model: StaffRecordsUIModel,
  id: number,
  values: UpdateStaffFormValues,
): StaffUIItem {
  const index = model.items.findIndex((item) => item.id === id);
  const current = model.items[index];
  const updated: StaffUIItem = {
    id,
    name: values.name ?? current.name,
    role: values.role ?? current.role,
  };

  model.items[index] = updated;
  return updated;
}

export function deleteStaffFromUI(model: StaffRecordsUIModel, id: number): void {
  model.items = model.items.filter((item) => item.id !== id);
}
