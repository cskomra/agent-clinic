import type { DatabaseConnection } from '../db/connection';
import {
  AppointmentsRepository,
  type AppointmentRecord,
  type CreateAppointmentInput,
  type UpdateAppointmentInput,
} from '../repositories/appointments.repository';

function assertPositiveInteger(value: number, label: string): void {
  if (value <= 0) {
    throw new Error(`${label} must be a positive integer.`);
  }
}

function assertNonBlank(value: string, label: string): void {
  if (!value.trim()) {
    throw new Error(`${label} is required.`);
  }
}

function toIdList(rows: Array<{ id: number }>): number[] {
  return rows.map((row) => row.id);
}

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

    const bookingIds = toIdList(rows);
    return this.resolveBookingsByIds(bookingIds);
  }

  public async updateBooking(id: number, input: UpdateAppointmentInput): Promise<AppointmentRecord> {
    assertPositiveInteger(id, 'Booking id');

    return this.appointmentsRepository.update(id, input);
  }

  private validateCreateInput(input: CreateAppointmentInput): void {
    assertPositiveInteger(input.agentId, 'agentId');
    assertPositiveInteger(input.staffId, 'staffId');
    assertNonBlank(input.startsAt, 'startsAt');
    assertNonBlank(input.notes, 'notes');
  }

  private async resolveBookingsByIds(bookingIds: number[]): Promise<AppointmentRecord[]> {
    const bookings = await Promise.all(
      bookingIds.map(async (bookingId) => this.appointmentsRepository.getById(bookingId)),
    );

    return bookings.filter((booking): booking is AppointmentRecord => booking !== null);
  }
}
