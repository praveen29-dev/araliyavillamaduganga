import { Pool, type QueryResultRow } from "pg";

const globalForDb = globalThis as unknown as { dbPool?: Pool };

function createPool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set");
  }

  return new Pool({ connectionString });
}

function getPool() {
  if (!globalForDb.dbPool) {
    globalForDb.dbPool = createPool();
  }
  return globalForDb.dbPool;
}

/** Lazy pool so importing this module during `next build` does not require DATABASE_URL. */
export const db = new Proxy({} as Pool, {
  get(_target, prop, receiver) {
    const pool = getPool();
    const value = Reflect.get(pool, prop, receiver);
    return typeof value === "function" ? value.bind(pool) : value;
  },
});

export async function query<T extends QueryResultRow>(
  text: string,
  values: unknown[] = []
): Promise<{ rows: T[]; rowCount: number }> {
  const result = await getPool().query<T>(text, values);
  return { rows: result.rows as T[], rowCount: result.rowCount ?? 0 };
}
