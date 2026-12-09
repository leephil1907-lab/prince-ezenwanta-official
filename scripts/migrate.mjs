#!/usr/bin/env node
/**
 * Apply every .sql file in migrations/ against DATABASE_URL, in filename order.
 *
 * Runs from Render's `preDeployCommand`, so schema changes land before the new
 * release takes traffic. Every statement in the migrations is idempotent
 * (`create table if not exists`, `add column if not exists`), so re-running is
 * safe — but applied filenames are still recorded in `schema_migrations` so a
 * broken file is obvious.
 *
 * Two deliberate behaviours:
 *   - An advisory lock serialises concurrent deploys, so two instances starting
 *     at once cannot both apply the same file.
 *   - A missing DATABASE_URL exits 0 locally (builds and previews have no
 *     database) but fails loudly on Render, where a missing connection string
 *     is a real misconfiguration that would otherwise surface at request time.
 *
 * Usage: node scripts/migrate.mjs
 */

import { readdir, readFile } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const here = dirname(fileURLToPath(import.meta.url));
const migrationsDir = join(here, "..", "migrations");

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  const onRender = Boolean(process.env.RENDER);
  const message = "[migrate] DATABASE_URL is not set — no database to migrate.";
  if (onRender) {
    console.error(`${message} This is a misconfiguration on Render; aborting.`);
    process.exit(1);
  }
  console.log(message);
  process.exit(0);
}

const ssl =
  process.env.PGSSLMODE === "disable" ? false : { rejectUnauthorized: false };

const client = new pg.Client({
  connectionString,
  ssl,
  application_name: "prince-ezenwanta-migrations",
});

// Arbitrary but stable: one lock id for this app's migrations.
const LOCK_ID = 742019261;

try {
  await client.connect();
  console.log("[migrate] connected");

  await client.query("select pg_advisory_lock($1)", [LOCK_ID]);

  await client.query(`
    create table if not exists schema_migrations (
      filename text primary key,
      applied_at timestamptz not null default now()
    );
  `);

  // Tolerate a table created by an earlier migrator that used `name`.
  await client.query(`
    do $$
    begin
      if exists (
        select 1 from information_schema.columns
        where table_name = 'schema_migrations' and column_name = 'name'
      ) and not exists (
        select 1 from information_schema.columns
        where table_name = 'schema_migrations' and column_name = 'filename'
      ) then
        alter table schema_migrations rename column name to filename;
      end if;
    end
    $$;
  `);

  const files = (await readdir(migrationsDir))
    .filter((f) => f.endsWith(".sql"))
    .sort();

  for (const file of files) {
    const { rows } = await client.query(
      "select 1 from schema_migrations where filename = $1",
      [file],
    );
    if (rows.length) {
      console.log(`[migrate] skip  ${file} (already applied)`);
      continue;
    }

    const sql = await readFile(join(migrationsDir, file), "utf8");
    console.log(`[migrate] apply ${file}`);

    // Each migration is one transaction: a failure rolls back cleanly and the
    // filename is not recorded, so the deploy stops instead of shipping a
    // half-migrated schema.
    await client.query("begin");
    try {
      await client.query(sql);
      await client.query(
        "insert into schema_migrations (filename) values ($1)",
        [file],
      );
      await client.query("commit");
    } catch (err) {
      await client.query("rollback");
      throw err;
    }
  }

  await client.query("select pg_advisory_unlock($1)", [LOCK_ID]);
  console.log("[migrate] done");
} catch (err) {
  console.error("[migrate] FAILED:", err.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
