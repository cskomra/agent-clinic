import { renderDashboardShell } from './ui/dashboard/shell';
import {
	createAgentsRecordsUIModel,
	submitCreateAgentForm,
	type AgentUIItem,
	type AgentsRecordsUIModel,
} from './ui/records/agents';
import {
	createAppointmentsRecordsUIModel,
	deleteAppointmentFromUI,
	submitCreateAppointmentForm,
	submitUpdateAppointmentForm,
	type AppointmentUIItem,
	type AppointmentsRecordsUIModel,
} from './ui/records/appointments';
import {
	createStaffRecordsUIModel,
	submitUpdateStaffForm,
	type StaffRecordsUIModel,
	type StaffUIItem,
} from './ui/records/staff';

export interface MainOperationalFlowSeed {
	role: 'agent' | 'staff';
	dashboardPath: string;
	bookingSeed: Array<{ agentId: number; staffId: number; startsAt: string; notes: string }>;
	recordsSeed: {
		agents: AgentUIItem[];
		staff: StaffUIItem[];
		appointments: AppointmentUIItem[];
	};
}

type SeedableModel<TItem extends { id: number }> = {
	items: TItem[];
	nextId: number;
};

function getNextId<TItem extends { id: number }>(items: TItem[]): number {
	return items.reduce((maxId, item) => Math.max(maxId, item.id), 0) + 1;
}

function seedModel<TItem extends { id: number }>(
	model: SeedableModel<TItem>,
	seed: TItem[],
): SeedableModel<TItem> {
	model.items = seed.map((item) => ({ ...item }));
	model.nextId = getNextId(model.items);
	return model;
}

function cloneAgentsModel(seed: AgentUIItem[]): AgentsRecordsUIModel {
	return seedModel(createAgentsRecordsUIModel(), seed);
}

function cloneStaffModel(seed: StaffUIItem[]): StaffRecordsUIModel {
	return seedModel(createStaffRecordsUIModel(), seed);
}

function cloneAppointmentsModel(seed: AppointmentUIItem[]): AppointmentsRecordsUIModel {
	return seedModel(createAppointmentsRecordsUIModel(), seed);
}

function createBookingModel(
	bookingSeed: MainOperationalFlowSeed['bookingSeed'],
): AppointmentsRecordsUIModel {
	const seededBookings = bookingSeed.map((item, index) => ({
		id: index + 1,
		agentId: item.agentId,
		staffId: item.staffId,
		startsAt: item.startsAt,
		notes: item.notes,
	}));

	return seedModel(createAppointmentsRecordsUIModel(), seededBookings);
}

export function createMainOperationalFlowHarness(seed: MainOperationalFlowSeed) {
	const bookingModel = createBookingModel(seed.bookingSeed);
	const agentsModel = cloneAgentsModel(seed.recordsSeed.agents);
	const staffModel = cloneStaffModel(seed.recordsSeed.staff);
	const appointmentsModel = cloneAppointmentsModel(seed.recordsSeed.appointments);

	return {
		renderDashboard(): string {
			return renderDashboardShell({
				title: 'AgentClinic Dashboard',
				role: seed.role,
				currentPath: seed.dashboardPath,
				metrics: [
					{ label: 'Bookings', value: String(bookingModel.items.length) },
					{ label: 'Agents', value: String(agentsModel.items.length) },
				],
			});
		},
		createBooking(input: { agentId: number; staffId: number; startsAt: string; notes: string }): string {
			const created = submitCreateAppointmentForm(bookingModel, input);
			return `Booking ${created.id}: ${created.notes}`;
		},
		updateBooking(
			id: number,
			input: { agentId?: number; staffId?: number; startsAt?: string; notes?: string },
		): string {
			const updated = submitUpdateAppointmentForm(bookingModel, id, input);
			return `Booking ${updated.id}: ${updated.notes}`;
		},
		createAgent(input: { name: string; status: string }): string {
			const created = submitCreateAgentForm(agentsModel, input);
			return `Agent ${created.id}: ${created.name}`;
		},
		updateStaff(id: number, input: { name?: string; role?: string }): string {
			const updated = submitUpdateStaffForm(staffModel, id, input);
			return `Staff ${updated.id}: ${updated.role}`;
		},
		deleteAppointment(id: number): string {
			deleteAppointmentFromUI(appointmentsModel, id);
			return `Appointment ${id} deleted`;
		},
	};
}

console.log('Happy developing ✨');
