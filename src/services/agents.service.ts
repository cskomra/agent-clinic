import type { DatabaseConnection } from '../db/connection';
import {
  AgentsRepository,
  type AgentRecord,
  type CreateAgentInput,
  type UpdateAgentInput,
} from '../repositories/agents.repository';

export class AgentsService {
  private readonly agentsRepository: AgentsRepository;

  public constructor(private readonly db: DatabaseConnection) {
    this.agentsRepository = new AgentsRepository(db);
  }

  public async createAgent(input: CreateAgentInput): Promise<AgentRecord> {
    return this.agentsRepository.create(input);
  }

  public async listAgents(): Promise<AgentRecord[]> {
    const rows = this.db.prepare('SELECT id FROM agents ORDER BY id').all() as Array<{ id: number }>;
    const agents = await Promise.all(rows.map(async (row) => this.agentsRepository.getById(row.id)));
    return agents.filter((agent): agent is AgentRecord => agent !== null);
  }

  public async updateAgent(id: number, input: UpdateAgentInput): Promise<AgentRecord> {
    return this.agentsRepository.update(id, input);
  }

  public async deleteAgent(id: number): Promise<void> {
    await this.agentsRepository.delete(id);
  }
}
