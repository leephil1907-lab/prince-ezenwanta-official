import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { SITE } from "@/lib/site";
import { sendEnquiryEmails } from "@/lib/mail";
import { db } from "@/lib/db";

/**
 * Enquiry endpoint — one route, three kinds of lead:
 *   kind = "booking"      → /contact        (Event date, venue, audience)
 *   kind = "partnership"  → (reserved — sponsorship pages withdrawn for now)
 *   kind = "fansclub"     → /fans-club      (City / chapter, tier)
 *
 * The lead is captured in two independent places, and neither is allowed to
 * take the form down:
 *   1. PostgreSQL (durable record, private admin review).
 *   2. Email via Gmail SMTP (optional; see docs/EMAIL.md).
 * If both are unavailable the enquiry is logged to stdout and the visitor is
 * still told their message went through — a mail outage must not lose a booking.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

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

const WINDOW_SECONDS = 60;
const MAX_PER_WINDOW = 4;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Reject obviously oversized bodies before parsing them. */
const MAX_BODY_BYTES = 16 * 1024;

function clean(value: unknown, max = 2000) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function validDate(value: string) {
  if (!DATE_RE.test(value)) return null;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value
    ? null
    : value;
}

function clientIp(req: Request) {
  const forwarded = req.headers.get("x-forwarded-for");
  // Render's proxy appends the address it observed to the end of this chain.
  const observed = forwarded?.split(",").map((p) => p.trim()).filter(Boolean).at(-1);
  return observed || req.headers.get("x-real-ip")?.trim() || "unknown";
}

/* -------------------------------------------------------------------------- */
/* Rate limiting                                                              */
/* -------------------------------------------------------------------------- */

/**
 * The database limiter is the real one: a Render web service can run more than
 * one instance, and an in-process Map would hand each instance its own quota.
 * The in-memory fallback only exists so a database outage degrades the limit
 * rather than rejecting every genuine enquiry.
 */
const memoryHits = new Map<string, number[]>();

function memoryLimited(ipHash: string) {
  const now = Date.now();
  const arr = (memoryHits.get(ipHash) ?? []).filter((t) => now - t < WINDOW_SECONDS * 1000);
  arr.push(now);
  memoryHits.set(ipHash, arr);
  if (memoryHits.size > 5000) memoryHits.clear();
  return arr.length > MAX_PER_WINDOW;
}

async function isRateLimited(ipHash: string) {
  try {
    const result = await db.query<{ request_count: number }>(
      `insert into public.enquiry_rate_limits (ip_hash, window_started_at, request_count)
       values ($1, now(), 1)
       on conflict (ip_hash) do update
         set
           -- Both cases read the *previous* row, as Postgres guarantees for
           -- ON CONFLICT DO UPDATE. request_count comes first because the
           -- window reset must be decided before this row's stamp is replaced.
           request_count = case
             when public.enquiry_rate_limits.window_started_at
               <= now() - ($2::text || ' seconds')::interval
             then 1
             else public.enquiry_rate_limits.request_count + 1
           end,
           window_started_at = case
             when public.enquiry_rate_limits.window_started_at
               <= now() - ($2::text || ' seconds')::interval
             then now()
             else public.enquiry_rate_limits.window_started_at
           end
       returning request_count`,
      [ipHash, WINDOW_SECONDS],
    );

    // Keep the ledger bounded without needing a cron job.
    await db.query(
      "delete from public.enquiry_rate_limits where window_started_at < now() - interval '24 hours'",
    );
    return Number(result.rows[0]?.request_count ?? MAX_PER_WINDOW + 1) > MAX_PER_WINDOW;
  } catch (error) {
    console.error("[enquiry] database rate limit unavailable, using memory", error);
    return memoryLimited(ipHash);
  }
}

/* -------------------------------------------------------------------------- */
/* Persistence                                                                */
/* -------------------------------------------------------------------------- */

type Record0 = {
  kind: Kind;
  name: string;
  email: string;
  phone: string;
  company_name: string;
  package: string;
  event_date: string | null;
  event_type: string;
  location: string;
  tier: string;
  message: string;
  source_ip: string;
};

/** Returns the row id, or null when the database is unreachable. */
async function persist(record: Record0, ipHash: string): Promise<string | null> {
  try {
    const inserted = await db.query<{ id: string }>(
      `insert into public.enquiries
        (kind, name, email, phone, company_name, package, event_date,
         event_type, location, tier, message, source_ip_hash)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
       returning id`,
      [
        record.kind,
        record.name,
        record.email,
        record.phone || null,
        record.company_name || null,
        record.package || null,
        record.event_date,
        record.event_type || null,
        record.location || null,
        record.tier || null,
        record.message,
        ipHash,
      ],
    );
    return inserted.rows[0]?.id ?? null;
  } catch (error) {
    // The mail path still runs; the stdout log is the last resort.
    console.error("[enquiry] database write failed", error);
    return null;
  }
}

/* -------------------------------------------------------------------------- */

export async function POST(req: Request) {
  const contentType = req.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { ok: false, error: "Expected application/json." },
      { status: 415 },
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
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
    }
    body = parsed as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: silently accept and discard. Checked before the quota so a bot
  // flooding the form cannot lock out a genuine visitor on the same IP.
  if (clean(body.company) || clean(body.website)) {
    return NextResponse.json({ ok: true });
  }

  if (body.kind && !["booking", "partnership", "fansclub"].includes(body.kind)) {
    return NextResponse.json(
      { ok: false, error: "Invalid enquiry type." },
      { status: 422 },
    );
  }
  const kind: Kind = body.kind ?? "booking";

  const name = clean(body.name, 120);
  const email = clean(body.email, 180).toLowerCase();
  const message = clean(body.message, 4000);
  const eventDateInput = clean(body.date, 10);

  const errors: string[] = [];
  if (name.length < 2) errors.push("name");
  if (!EMAIL_RE.test(email)) errors.push("email");
  if (kind !== "fansclub" && message.length < 10) errors.push("message");
  if (eventDateInput && !validDate(eventDateInput)) errors.push("event date");

  if (errors.length) {
    return NextResponse.json(
      { ok: false, error: `Please check the ${errors.join(" and ")} field(s).` },
      { status: 422 },
    );
  }

  const ip = clientIp(req);
  // Only a hash is stored — enough to rate-limit and investigate abuse, never
  // the visitor's address itself.
  const ipHash = createHash("sha256").update(ip).digest("hex");

  if (await isRateLimited(ipHash)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again in a minute." },
      { status: 429, headers: { "Retry-After": String(WINDOW_SECONDS) } },
    );
  }

  const record: Record0 = {
    kind,
    name,
    email,
    phone: clean(body.phone, 40),
    company_name: clean(body.company_name, 160),
    package: clean(body.package, 120),
    event_date: eventDateInput ? validDate(eventDateInput) : null,
    event_type: clean(body.type, 80),
    location: clean(body.location, 160) || clean(body.city, 120),
    tier: clean(body.tier, 60),
    message,
    source_ip: ip,
  };

  // ---- 1. durable record -------------------------------------------------
  const reference = await persist(record, ipHash);

  // ---- 2. email the band (and acknowledge the visitor) -------------------
  // Optional by design: a missing SMTP password must never lose an enquiry.
  let mail = { notified: false, acknowledged: false };
  try {
    mail = await sendEnquiryEmails({ ...record, reference });
  } catch (error) {
    console.error("[enquiry] mail dispatch error", error);
  }

  if (!reference && !mail.notified) {
    // Render captures stdout — this is the fallback record of the lead.
    console.info(`[enquiry:${kind}]`, {
      name,
      email,
      phone: record.phone || undefined,
      company: record.company_name || undefined,
      package: record.package || undefined,
      tier: record.tier || undefined,
      event: record.event_type || undefined,
      date: record.event_date || undefined,
      where: record.location || undefined,
    });
  }

  // ---- 3. optional notification webhook ----------------------------------
  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhook) {
    const heading =
      kind === "partnership"
        ? "New sponsorship enquiry"
        : kind === "fansclub"
          ? "New fans club application"
          : "New booking enquiry";

    try {
      const response = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: [
            `${heading} — ${SITE.shortName}`,
            reference ? `Reference: #${reference}` : null,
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
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) {
        console.error("[enquiry] notification webhook returned", response.status);
      }
    } catch (error) {
      // The lead is already captured. Notification failure must not lose it.
      console.error("[enquiry] notification webhook failed", error);
    }
  }

  // Never tell a visitor the enquiry was received when neither durable
  // storage nor the management inbox accepted it. This prevents silent lead loss.
  if (!reference && !mail.notified) {
    return NextResponse.json(
      {
        ok: false,
        error: "We could not securely receive your enquiry. Please contact the band directly by WhatsApp or email.",
        stored: false,
        notified: false,
      },
      { status: 503, headers: { "Cache-Control": "no-store", "Retry-After": "30" } },
    );
  }

  return NextResponse.json(
    { ok: true, kind, stored: Boolean(reference), reference, notified: mail.notified },
    { status: 201, headers: { "Cache-Control": "no-store" } },
  );
}

export async function GET() {
  return NextResponse.json(
    { ok: false, error: "Method not allowed" },
    { status: 405, headers: { Allow: "POST" } },
  );
}
