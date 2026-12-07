import pg from "pg";

const { Pool } = pg;

type DbGlobal = typeof globalThis & { __princeEzenwantaPool?: InstanceType<typeof Pool> };
const globalForDb = globalThis as DbGlobal;

function createPool() {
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

  return pool;
}

export const db = globalForDb.__princeEzenwantaPool ?? createPool();

if (process.env.NODE_ENV !== "production") {
  globalForDb.__princeEzenwantaPool = db;
}
