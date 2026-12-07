import pg from "pg";

const { Pool } = pg;

type PoolType = InstanceType<typeof Pool>;
type DbGlobal = typeof globalThis & { __princeEzenwantaPool?: PoolType };

function getPool(): PoolType {
  const globalForDb = globalThis as DbGlobal;
  if (globalForDb.__princeEzenwantaPool) return globalForDb.__princeEzenwantaPool;

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured");
  }

  const pool = new Pool({
    connectionString,
    max: 5,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
    keepAlive: true,
    ssl: process.env.PGSSLMODE === "require"
      ? { rejectUnauthorized: false }
      : undefined,
    application_name: "prince-ezenwanta-official",
  });

  pool.on("error", (error) => {
    console.error("[postgres] idle client error", error);
  });

  globalForDb.__princeEzenwantaPool = pool;
  return pool;
}

/**
 * Lazily create the connection pool so Next.js can compile the app without
 * requiring a live database during the build phase.
 */
export const db = new Proxy({} as PoolType, {
  get(_target, property) {
    const pool = getPool();
    const value = Reflect.get(pool, property, pool);
    return typeof value === "function" ? value.bind(pool) : value;
  },
});
