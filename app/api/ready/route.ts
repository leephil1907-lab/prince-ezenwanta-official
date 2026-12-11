import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Readiness check: verifies the private PostgreSQL connection separately.
 *
 * Two things matter here that did not before:
 *
 * 1. It is authenticated. It was public, and every hit ran `select 1` against a
 *    single-connection-per-visitor pool. An unauthenticated caller could loop
 *    this endpoint and exhaust the pool, which then made genuine enquiries fail
 *    their rate-limit insert. Infrastructure checks present the admin
 *    credentials; the world at large gets a 401 and no database work happens.
 *
 * 2. It is rate limited per caller even when authenticated, so a misconfigured
 *    uptime checker polling every second cannot hammer Postgres.
 */
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 12;
const hits = new Map<string, number[]>();

function limited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 500) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function authorized(request: Request) {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  // No credentials configured means no readiness endpoint. Failing closed is
  // the only safe default for something that touches the database.
  if (!username || !password) return null;

  const header = request.headers.get("authorization") ?? "";
  if (!header.startsWith("Basic ")) return null;

  let decoded = "";
  try {
    decoded = Buffer.from(header.slice(6), "base64").toString("utf8");
  } catch {
    return null;
  }
  const sep = decoded.indexOf(":");
  if (sep < 1) return null;
  if (decoded.slice(0, sep) !== username || decoded.slice(sep + 1) !== password) return null;
  return username;
}

export async function GET(request: Request) {
  const user = authorized(request);
  if (!user) {
    return NextResponse.json(
      { status: "unauthorized" },
      {
        status: 401,
        headers: {
          "WWW-Authenticate": 'Basic realm="Readiness", charset="UTF-8"',
          "Cache-Control": "no-store",
        },
      },
    );
  }

  if (limited(user)) {
    return NextResponse.json(
      { status: "throttled" },
      { status: 429, headers: { "Cache-Control": "no-store", "Retry-After": "60" } },
    );
  }

  try {
    await db.query("select 1");
    return NextResponse.json(
      { status: "ready", database: "connected", timestamp: new Date().toISOString() },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("[ready] database check failed", error);
    // The reason is logged, never returned: an error string here can leak the
    // host, port or user of a private database.
    return NextResponse.json(
      { status: "not-ready", database: "unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
