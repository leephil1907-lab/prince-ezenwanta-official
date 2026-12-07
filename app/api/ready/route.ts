import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Readiness check: verifies the private PostgreSQL connection separately. */
export async function GET() {
  try {
    await db.query("select 1");
    return NextResponse.json(
      { status: "ready", database: "connected", timestamp: new Date().toISOString() },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("[ready] database check failed", error);
    return NextResponse.json(
      { status: "not-ready", database: "unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
