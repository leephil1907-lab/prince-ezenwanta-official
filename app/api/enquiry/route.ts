import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { SITE } from "@/lib/site";
import { db } from "@/lib/db";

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
  company?: string;
  website?: string;
};

const WINDOW_SECONDS = 60;
const MAX_PER_WINDOW = 4;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function clean(value: unknown, max = 2000) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function validDate(value: string) {
  if (!value) return null;
  if (!DATE_RE.test(value)) return null;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value
    ? null
    : value;
}

function clientIp(req: Request) {
  const direct = req.headers.get("x-real-ip")?.trim();
  if (direct) return direct;
  const forwarded = req.headers.get("x-forwarded-for");
  // Proxies append their observed client address to the forwarded chain.
  return forwarded?.split(",").map((part) => part.trim()).filter(Boolean).at(-1) ?? "unknown";
}

async function isRateLimited(ip: string) {
  const ipHash = createHash("sha256").update(ip).digest("hex");
  const result = await db.query<{ request_count: number }>(
    `insert into public.enquiry_rate_limits (ip_hash, window_started_at, request_count)
     values ($1, now(), 1)
     on conflict (ip_hash) do update
       set window_started_at = case
         when public.enquiry_rate_limits.window_started_at
           <= now() - make_interval(secs => $2)
         then now()
         else public.enquiry_rate_limits.window_started_at
       end,
       request_count = case
         when public.enquiry_rate_limits.window_started_at
           <= now() - make_interval(secs => $2)
         then 1
         else public.enquiry_rate_limits.request_count + 1
       end
     returning request_count`,
    [ipHash, WINDOW_SECONDS],
  );

  // Remove expired keys so the limiter table stays bounded over time.
  await db.query(
    "delete from public.enquiry_rate_limits where window_started_at < now() - interval '24 hours'",
  );
  return Number(result.rows[0]?.request_count ?? MAX_PER_WINDOW + 1) > MAX_PER_WINDOW;
}

export async function POST(req: Request) {
  const contentLength = Number(req.headers.get("content-length") ?? "0");
  if (contentLength > 16_384) {
    return NextResponse.json({ ok: false, error: "Request is too large." }, { status: 413 });
  }

  let body: Payload;
  try {
    const raw = await req.text();
    if (raw.length > 16_384) {
      return NextResponse.json({ ok: false, error: "Request is too large." }, { status: 413 });
    }
    const parsed: unknown = JSON.parse(raw);\n    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {\n      return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });\n    }\n    body = parsed as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: accept automated submissions without storing them.
  if (clean(body.company) || clean(body.website)) {
    return NextResponse.json({ ok: true });
  }

  const kind = body.kind ?? "booking";
  if (!["booking", "partnership", "fansclub"].includes(kind)) {
    return NextResponse.json({ ok: false, error: "Invalid enquiry type." }, { status: 422 });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 180).toLowerCase();
  const phone = clean(body.phone, 40);
  const message = clean(body.message, 4000);
  const eventDateInput = clean(body.date, 10);
  const eventDate = eventDateInput ? validDate(eventDateInput) : null;

  const errors: string[] = [];
  if (name.length < 2) errors.push("name");
  if (!EMAIL_RE.test(email)) errors.push("email");
  if (kind !== "fansclub" && message.length < 10) errors.push("message");
  if (eventDateInput && !eventDate) errors.push("event date");

  if (errors.length) {
    return NextResponse.json(
      { ok: false, error: `Please check the ${errors.join(" and ")} field(s).` },
      { status: 422 },
    );
  }

  const ipHash = createHash("sha256").update(clientIp(req)).digest("hex");
  try {
    if (await isRateLimited(clientIp(req))) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please try again in a minute." },
        { status: 429, headers: { "Retry-After": String(WINDOW_SECONDS) } },
      );
    }

    const inserted = await db.query<{ id: string }>(
      `insert into public.enquiries
        (kind, name, email, phone, company_name, package, event_date,
         event_type, location, tier, message, source_ip_hash)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
       returning id`,
      [
        kind,
        name,
        email,
        phone || null,
        clean(body.company_name, 160) || null,
        clean(body.package, 120) || null,
        eventDate,
        clean(body.type, 80) || null,
        clean(body.location, 160) || clean(body.city, 120) || null,
        clean(body.tier, 60) || null,
        message,
        ipHash,
      ],
    );

    const webhook = process.env.ENQUIRY_WEBHOOK_URL;
    if (webhook) {
      const heading =
        kind === "partnership" ? "New partnership enquiry"
          : kind === "fansclub" ? "New fans club application"
            : "New booking enquiry";
      try {
        const response = await fetch(webhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: [
              `${heading} — ${SITE.shortName}`,
              `Reference: #${inserted.rows[0].id}`,
              `Name: ${name}`,
              `Email: ${email}`,
              phone ? `Phone: ${phone}` : null,
              clean(body.company_name) ? `Company: ${clean(body.company_name, 160)}` : null,
              clean(body.package) ? `Package: ${clean(body.package, 120)}` : null,
              clean(body.tier) ? `Tier: ${clean(body.tier, 60)}` : null,
              clean(body.type) ? `Type: ${clean(body.type, 80)}` : null,
              eventDate ? `Date: ${eventDate}` : null,
              clean(body.location) || clean(body.city) ? `Where: ${clean(body.location, 160) || clean(body.city, 120)}` : null,
              message || null,
            ].filter(Boolean).join("\n"),
          }),
          signal: AbortSignal.timeout(5000),
        });
        if (!response.ok) {
          console.error("[enquiry] notification webhook returned", response.status);
        }
      } catch (error) {
        // The lead is already saved. Notification failure must not lose it.
        console.error("[enquiry] notification webhook failed", error);
      }
    }

    return NextResponse.json(
      { ok: true, stored: true, reference: inserted.rows[0].id, kind },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("[enquiry] database write failed", error);
    return NextResponse.json(
      { ok: false, error: "Your enquiry could not be saved. Please contact the band on WhatsApp." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { ok: false, error: "Method not allowed" },
    { status: 405, headers: { Allow: "POST" } },
  );
}
