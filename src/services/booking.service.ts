import type { DatabaseConnection } from '../db/connection';
import {
  AppointmentsRepository,
  type AppointmentRecord,
  type CreateAppointmentInput,
  type UpdateAppointmentInput,
} from '../repositories/appointments.repository';

export class BookingService {
  private readonly appointmentsRepository: AppointmentsRepository;

  public constructor(private readonly db: DatabaseConnection) {
    this.appointmentsRepository = new AppointmentsRepository(db);
  }

  public async createBooking(input: CreateAppointmentInput): Promise<AppointmentRecord> {
    this.validateCreateInput(input);
    return this.appointmentsRepository.create(input);
  }

  public async listBookings(): Promise<AppointmentRecord[]> {
    const rows = this.db
      .prepare('SELECT id FROM appointments ORDER BY id')
      .all() as Array<{ id: number }>;

    const bookings = await Promise.all(rows.map(async (row) => this.appointmentsRepository.getById(row.id)));
    return bookings.filter((booking): booking is AppointmentRecord => booking !== null);
  }

  public async updateBooking(id: number, input: UpdateAppointmentInput): Promise<AppointmentRecord> {
    if (id <= 0) {
      throw new Error('Booking id must be a positive integer.');
    }

    return this.appointmentsRepository.update(id, input);
  }

  private validateCreateInput(input: CreateAppointmentInput): void {
    if (input.agentId <= 0) {
      throw new Error('agentId must be a positive integer.');
    }

    if (input.staffId <= 0) {
      throw new Error('staffId must be a positive integer.');
    }

    if (!input.startsAt.trim()) {
      throw new Error('startsAt is required.');
    }

    if (!input.notes.trim()) {
      throw new Error('notes is required.');
    }
  }
}
