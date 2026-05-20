import type { DatabaseConnection } from '../db/connection';
import { asNullable, toInsertId } from './repository.utils';

export interface AgentRecord {
  id: number;
  name: string;
  status: string;
}

export interface CreateAgentInput {
  name: string;
  status: string;
}

export interface UpdateAgentInput {
  name?: string;
  status?: string;
}

interface AgentRow {
  id: number;
  name: string;
  status: string;
}

export class AgentsRepository {
  public constructor(private readonly db: DatabaseConnection) {}

  public async create(input: CreateAgentInput): Promise<AgentRecord> {
    const insert = this.db
      .prepare('INSERT INTO agents (name, status) VALUES (?, ?)')
      .run(input.name, input.status);

    return {
      id: toInsertId(insert.lastInsertRowid),
      name: input.name,
      status: input.status,
    };
  }

  public async getById(id: number): Promise<AgentRecord | null> {
    const row = this.db
      .prepare('SELECT id, name, status FROM agents WHERE id = ?')
      .get(id) as AgentRow | undefined;

    return asNullable(row);
  }

  public async update(id: number, input: UpdateAgentInput): Promise<AgentRecord> {
    const current = (await this.getById(id)) as AgentRecord;
    const nextName = input.name ?? current.name;
    const nextStatus = input.status ?? current.status;

    this.db
      .prepare('UPDATE agents SET name = ?, status = ? WHERE id = ?')
      .run(nextName, nextStatus, id);

    return {
      id,
      name: nextName,
      status: nextStatus,
    };
  }

  public async delete(id: number): Promise<void> {
    this.db.prepare('DELETE FROM agents WHERE id = ?').run(id);
  }
}
