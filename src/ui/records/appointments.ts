export interface AppointmentUIItem {
  id: number;
  agentId: number;
  staffId: number;
  startsAt: string;
  notes: string;
}

export interface AppointmentsRecordsUIModel {
  items: AppointmentUIItem[];
  nextId: number;
}

export interface CreateAppointmentFormValues {
  agentId: number;
  staffId: number;
  startsAt: string;
  notes: string;
}

export interface UpdateAppointmentFormValues {
  agentId?: number;
  staffId?: number;
  startsAt?: string;
  notes?: string;
}

export function createAppointmentsRecordsUIModel(): AppointmentsRecordsUIModel {
  return {
    items: [],
    nextId: 1,
  };
}

export function submitCreateAppointmentForm(
  model: AppointmentsRecordsUIModel,
  values: CreateAppointmentFormValues,
): AppointmentUIItem {
  const created: AppointmentUIItem = {
    id: model.nextId,
    agentId: values.agentId,
    staffId: values.staffId,
    startsAt: values.startsAt,
    notes: values.notes,
  };

  model.nextId += 1;
  model.items.push(created);
  return created;
}

export function submitUpdateAppointmentForm(
  model: AppointmentsRecordsUIModel,
  id: number,
  values: UpdateAppointmentFormValues,
): AppointmentUIItem {
  const index = model.items.findIndex((item) => item.id === id);
  const current = model.items[index];
  const updated: AppointmentUIItem = {
    id,
    agentId: values.agentId ?? current.agentId,
    staffId: values.staffId ?? current.staffId,
    startsAt: values.startsAt ?? current.startsAt,
    notes: values.notes ?? current.notes,
  };

  model.items[index] = updated;
  return updated;
}

export function deleteAppointmentFromUI(model: AppointmentsRecordsUIModel, id: number): void {
  model.items = model.items.filter((item) => item.id !== id);
}
