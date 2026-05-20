import Database from 'better-sqlite3';

export type DatabaseConnection = Database.Database;

export function openInMemoryDatabase(): DatabaseConnection {
  const db = new Database(':memory:');
  db.pragma('foreign_keys = ON');
  return db;
}
