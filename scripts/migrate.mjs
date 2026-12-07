import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import pg from "pg";

const { Pool } = pg;
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is required to run database migrations");
}

const pool = new Pool({
  connectionString,
  max: 1,
  connectionTimeoutMillis: 10_000,
  ssl: process.env.PGSSLMODE === "require"
    ? { rejectUnauthorized: false }
    : undefined,
  application_name: "prince-ezenwanta-migrations",
});

const migrationsDir = join(process.cwd(), "migrations");

try {
  const client = await pool.connect();
  try {
    await client.query("select pg_advisory_lock(742019261)");
    await client.query(`
      create table if not exists public.schema_migrations (
        name text primary key,
        applied_at timestamptz not null default now()
      )
    `);

    const files = (await readdir(migrationsDir))
      .filter((file) => file.endsWith(".sql"))
      .sort();

    for (const file of files) {
      const alreadyApplied = await client.query(
        "select 1 from public.schema_migrations where name = $1",
        [file],
      );
      if (alreadyApplied.rowCount) {
        console.log(`[migrate] already applied: ${file}`);
        continue;
      }

      const sql = await readFile(join(migrationsDir, file), "utf8");
      await client.query("begin");
      try {
        await client.query(sql);
        await client.query(
          "insert into public.schema_migrations (name) values ($1)",
          [file],
        );
        await client.query("commit");
        console.log(`[migrate] applied: ${file}`);
      } catch (error) {
        await client.query("rollback");
        throw error;
      }
    }

    await client.query("select pg_advisory_unlock(742019261)");
  } finally {
    client.release();
  }
} finally {
  await pool.end();
}
