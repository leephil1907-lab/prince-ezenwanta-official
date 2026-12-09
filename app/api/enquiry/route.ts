import { NextResponse } from "next/server";
import { SITE } from "@/lib/site";

/**
 * Enquiry endpoint — one route, three kinds of lead:
 *   kind = "booking"      → /contact        (Event date, venue, audience)
 *   kind = "partnership"  → (reserved — sponsorship pages withdrawn for now)
 *   kind = "fansclub"     → /fans-club      (City / chapter, tier)
 *
 * Validates server-side, blocks bots with a honeypot, rate-limits per IP,
 * stores in Supabase when configured, and optionally notifies a webhook.
 */

type Kind = "booking" | "partnership" | "fansclub";

type Payload = {
  kind?: Kind;
  name?: string;
  email?: string;
  phone?: string;
  date?: string;
  type?: string;
  location?: string;
  message?: string;
  company_name?: string;
  package?: string;
  city?: string;
  tier?: string;
  /** honeypots */
  company?: string;
  website?: string;
};

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 4;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > MAX_PER_WINDOW;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value: unknown, max = 2000) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

/** Reject obviously oversized bodies before parsing them. */
const MAX_BODY_BYTES = 16 * 1024;

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "unknown";

  const contentType = req.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { ok: false, error: "Expected application/json." },
      { status: 415 }
    );
  }

  const declared = Number(req.headers.get("content-length") ?? 0);
  if (declared > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "Request too large." }, { status: 413 });
  }

  let body: Payload;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: false, error: "Request too large." }, { status: 413 });
    }
    body = JSON.parse(raw) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  // honeypot: silently accept and discard (checked before the quota so a bot
  // flooding the form cannot lock out a genuine visitor on the same IP)
  if (clean(body.company) || clean(body.website)) {
    return NextResponse.json({ ok: true });
  }

  const kind: Kind =
    body.kind === "partnership" || body.kind === "fansclub" ? body.kind : "booking";

  const name = clean(body.name, 120);
  const email = clean(body.email, 180);
  const message = clean(body.message, 4000);

  const errors: string[] = [];
  if (name.length < 2) errors.push("name");
  if (!EMAIL_RE.test(email)) errors.push("email");
  if (kind !== "fansclub" && message.length < 10) errors.push("message");
  if (errors.length) {
    return NextResponse.json(
      { ok: false, error: `Please check the ${errors.join(" and ")} field(s).` },
      { status: 422 }
    );
  }

  const record = {
    kind,
    name,
    email,
    phone: clean(body.phone, 40),
    company_name: clean(body.company_name, 160),
    package: clean(body.package, 120),
    event_date: clean(body.date, 40) || null,
    event_type: clean(body.type, 80),
    location: clean(body.location, 160) || clean(body.city, 120),
    tier: clean(body.tier, 60),
    message,
    source_ip: ip,
    created_at: new Date().toISOString(),
  };

  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again in a minute." },
      { status: 429 }
    );
  }

  // ---- persist (Supabase REST, no extra dependency) ----------------------
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  let stored = false;

  if (supabaseUrl && supabaseKey) {
    try {
      const res = await fetch(`${supabaseUrl}/rest/v1/enquiries`, {
        method: "POST",
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(record),
      });
      stored = res.ok;
      if (!res.ok) console.error("[enquiry] supabase insert failed", res.status, await res.text());
    } catch (err) {
      console.error("[enquiry] supabase request error", err);
    }
  } else {
    console.info(`[enquiry:${kind}] no Supabase env configured — logging lead only`, {
      name,
      email,
      company: record.company_name || undefined,
      package: record.package || undefined,
    });
  }

  // ---- optional notification webhook -------------------------------------
  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhook) {
    const heading =
      kind === "partnership"
        ? "New sponsorship enquiry"
        : kind === "fansclub"
          ? "New fans club application"
          : "New booking enquiry";

    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: [
            `${heading} — ${SITE.shortName}`,
            `Name: ${name}`,
            `Email: ${email}`,
            record.phone ? `Phone: ${record.phone}` : null,
            record.company_name ? `Company: ${record.company_name}` : null,
            record.package ? `Package: ${record.package}` : null,
            record.tier ? `Tier: ${record.tier}` : null,
            record.event_type ? `Type: ${record.event_type}` : null,
            record.event_date ? `Date: ${record.event_date}` : null,
            record.location ? `Where: ${record.location}` : null,
            message ? `\n${message}` : null,
          ]
            .filter(Boolean)
            .join("\n"),
        }),
      });
    } catch (err) {
      console.error("[enquiry] webhook failed", err);
    }
  }

  return NextResponse.json({ ok: true, stored, kind });
}

export async function GET() {
  return NextResponse.json({ ok: false, error: "Method not allowed" }, { status: 405 });
}
