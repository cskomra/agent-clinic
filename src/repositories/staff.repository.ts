import type { DatabaseConnection } from '../db/connection';
import { asNullable, toInsertId } from './repository.utils';

export interface StaffRecord {
  id: number;
  name: string;
  role: string;
}

export interface CreateStaffInput {
  name: string;
  role: string;
}

export interface UpdateStaffInput {
  name?: string;
  role?: string;
}

interface StaffRow {
  id: number;
  name: string;
  role: string;
}

export class StaffRepository {
  public constructor(private readonly db: DatabaseConnection) {}

  public async create(input: CreateStaffInput): Promise<StaffRecord> {
    const insert = this.db
      .prepare('INSERT INTO staff (name, role) VALUES (?, ?)')
      .run(input.name, input.role);

    return {
      id: toInsertId(insert.lastInsertRowid),
      name: input.name,
      role: input.role,
    };
  }

  public async getById(id: number): Promise<StaffRecord | null> {
    const row = this.db
      .prepare('SELECT id, name, role FROM staff WHERE id = ?')
      .get(id) as StaffRow | undefined;

    return asNullable(row);
  }

  public async update(id: number, input: UpdateStaffInput): Promise<StaffRecord> {
    const current = (await this.getById(id)) as StaffRecord;
    const nextName = input.name ?? current.name;
    const nextRole = input.role ?? current.role;

    this.db
      .prepare('UPDATE staff SET name = ?, role = ? WHERE id = ?')
      .run(nextName, nextRole, id);

    return {
      id,
      name: nextName,
      role: nextRole,
    };
  }

  public async delete(id: number): Promise<void> {
    this.db.prepare('DELETE FROM staff WHERE id = ?').run(id);
  }
}
