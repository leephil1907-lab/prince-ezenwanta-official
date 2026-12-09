import { NextResponse } from "next/server";
import { mailStatus } from "@/lib/mail";

/**
 * Render health check target (see healthCheckPath in render.yaml).
 *
 * Must stay cheap and dependency-free: it is polled continuously and is what
 * decides whether a deploy is promoted. It reports mail configuration but
 * never fails because mail is off — the site is fully functional without it.
 * Database readiness is a separate concern, handled by /api/ready.
 */
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export function GET() {
  return NextResponse.json(
    {
      ok: true,
      status: "ok",
      service: "prince-ezenwanta-official",
      uptime: Math.round(process.uptime()),
      mail: mailStatus(),
    },
    { headers: { "Cache-Control": "no-store, max-age=0" } },
  );
}
