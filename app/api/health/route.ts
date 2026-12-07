import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Liveness check: intentionally does not depend on PostgreSQL availability. */
export async function GET() {
  return NextResponse.json(
    { status: "ok", service: "web" },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
