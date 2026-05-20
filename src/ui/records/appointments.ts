import { createCrudModel, createCrudItem, deleteCrudItem, updateCrudItem } from './shared';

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
  return createCrudModel<AppointmentUIItem>();
}

export function submitCreateAppointmentForm(
  model: AppointmentsRecordsUIModel,
  values: CreateAppointmentFormValues,
): AppointmentUIItem {
  return createCrudItem(model, (id) => ({
    id,
    agentId: values.agentId,
    staffId: values.staffId,
    startsAt: values.startsAt,
    notes: values.notes,
  }));
}

export function submitUpdateAppointmentForm(
  model: AppointmentsRecordsUIModel,
  id: number,
  values: UpdateAppointmentFormValues,
): AppointmentUIItem {
  return updateCrudItem(model, id, (current) => ({
    id,
    agentId: values.agentId ?? current.agentId,
    staffId: values.staffId ?? current.staffId,
    startsAt: values.startsAt ?? current.startsAt,
    notes: values.notes ?? current.notes,
  }));
}

export function deleteAppointmentFromUI(model: AppointmentsRecordsUIModel, id: number): void {
  deleteCrudItem(model, id);
}
