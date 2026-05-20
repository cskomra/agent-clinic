import type { DatabaseConnection } from '../db/connection';
import {
  AppointmentsRepository,
  type AppointmentRecord,
  type CreateAppointmentInput,
  type UpdateAppointmentInput,
} from '../repositories/appointments.repository';

export class AppointmentsService {
  private readonly appointmentsRepository: AppointmentsRepository;

  public constructor(private readonly db: DatabaseConnection) {
    this.appointmentsRepository = new AppointmentsRepository(db);
  }

  public async createAppointment(input: CreateAppointmentInput): Promise<AppointmentRecord> {
    return this.appointmentsRepository.create(input);
  }

  public async listAppointments(): Promise<AppointmentRecord[]> {
    const rows = this.db
      .prepare('SELECT id FROM appointments ORDER BY id')
      .all() as Array<{ id: number }>;

    const records = await Promise.all(
      rows.map(async (row) => this.appointmentsRepository.getById(row.id)),
    );

    return records.filter((record): record is AppointmentRecord => record !== null);
  }

  public async updateAppointment(
    id: number,
    input: UpdateAppointmentInput,
  ): Promise<AppointmentRecord> {
    return this.appointmentsRepository.update(id, input);
  }

  public async deleteAppointment(id: number): Promise<void> {
    await this.appointmentsRepository.delete(id);
  }
}
