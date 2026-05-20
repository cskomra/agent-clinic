import type { DatabaseConnection } from '../db/connection';
import {
  StaffRepository,
  type CreateStaffInput,
  type StaffRecord,
  type UpdateStaffInput,
} from '../repositories/staff.repository';

export class StaffService {
  private readonly staffRepository: StaffRepository;

  public constructor(private readonly db: DatabaseConnection) {
    this.staffRepository = new StaffRepository(db);
  }

  public async createStaff(input: CreateStaffInput): Promise<StaffRecord> {
    return this.staffRepository.create(input);
  }

  public async listStaff(): Promise<StaffRecord[]> {
    const rows = this.db.prepare('SELECT id FROM staff ORDER BY id').all() as Array<{ id: number }>;
    const records = await Promise.all(rows.map(async (row) => this.staffRepository.getById(row.id)));
    return records.filter((record): record is StaffRecord => record !== null);
  }

  public async updateStaff(id: number, input: UpdateStaffInput): Promise<StaffRecord> {
    return this.staffRepository.update(id, input);
  }

  public async deleteStaff(id: number): Promise<void> {
    await this.staffRepository.delete(id);
  }
}
