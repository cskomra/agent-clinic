export function toInsertId(lastInsertRowid: number | bigint): number {
  return Number(lastInsertRowid);
}

export function asNullable<T>(row: T | undefined): T | null {
  return row ?? null;
}