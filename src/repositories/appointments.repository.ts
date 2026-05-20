import type { DatabaseConnection } from '../db/connection';
import { toInsertId } from './repository.utils';

export interface AppointmentRecord {
  id: number;
  agentId: number;
  staffId: number;
  startsAt: string;
  notes: string;
}

export interface CreateAppointmentInput {
  agentId: number;
  staffId: number;
  startsAt: string;
  notes: string;
}

export interface UpdateAppointmentInput {
  agentId?: number;
  staffId?: number;
  startsAt?: string;
  notes?: string;
}

interface AppointmentRow {
  id: number;
  agent_id: number;
  staff_id: number;
  starts_at: string;
  notes: string;
}

export class AppointmentsRepository {
  public constructor(private readonly db: DatabaseConnection) {}

  public async create(input: CreateAppointmentInput): Promise<AppointmentRecord> {
    const insert = this.db
      .prepare('INSERT INTO appointments (agent_id, staff_id, starts_at, notes) VALUES (?, ?, ?, ?)')
      .run(input.agentId, input.staffId, input.startsAt, input.notes);

    return {
      id: toInsertId(insert.lastInsertRowid),
      agentId: input.agentId,
      staffId: input.staffId,
      startsAt: input.startsAt,
      notes: input.notes,
    };
  }

  public async getById(id: number): Promise<AppointmentRecord | null> {
    const row = this.db
      .prepare(
        'SELECT id, agent_id, staff_id, starts_at, notes FROM appointments WHERE id = ?',
      )
      .get(id) as AppointmentRow | undefined;

    if (!row) {
      return null;
    }

    return {
      id: row.id,
      agentId: row.agent_id,
      staffId: row.staff_id,
      startsAt: row.starts_at,
      notes: row.notes,
    };
  }

  public async update(id: number, input: UpdateAppointmentInput): Promise<AppointmentRecord> {
    const current = (await this.getById(id)) as AppointmentRecord;
    const nextAgentId = input.agentId ?? current.agentId;
    const nextStaffId = input.staffId ?? current.staffId;
    const nextStartsAt = input.startsAt ?? current.startsAt;
    const nextNotes = input.notes ?? current.notes;

    this.db
      .prepare(
        'UPDATE appointments SET agent_id = ?, staff_id = ?, starts_at = ?, notes = ? WHERE id = ?',
      )
      .run(nextAgentId, nextStaffId, nextStartsAt, nextNotes, id);

    return {
      id,
      agentId: nextAgentId,
      staffId: nextStaffId,
      startsAt: nextStartsAt,
      notes: nextNotes,
    };
  }

  public async delete(id: number): Promise<void> {
    this.db.prepare('DELETE FROM appointments WHERE id = ?').run(id);
  }
}
