import type { DatabaseConnection } from './connection';
import { openInMemoryDatabase } from './connection';

export async function createTestDatabase(): Promise<DatabaseConnection> {
  return openInMemoryDatabase();
}

export async function initializeSchema(db: DatabaseConnection): Promise<void> {
  db.exec(`
    CREATE TABLE IF NOT EXISTS agents (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      status TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS staff (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      role TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS appointments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      agent_id INTEGER NOT NULL,
      staff_id INTEGER NOT NULL,
      starts_at TEXT NOT NULL,
      notes TEXT NOT NULL,
      FOREIGN KEY (agent_id) REFERENCES agents(id),
      FOREIGN KEY (staff_id) REFERENCES staff(id)
    );
  `);
}
