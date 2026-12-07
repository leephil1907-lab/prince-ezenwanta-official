import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { SITE } from "@/lib/site";

/**
 * Enquiry endpoint for booking, partnership and fans-club applications.
 * Production requires Supabase so submissions are never silently discarded.
 * Rate limiting is atomic and shared across instances through a Supabase RPC.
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
  company?: string;
  website?: string;
};

const WINDOW_SECONDS = 60;
const MAX_PER_WINDOW = 4;
const localHits = new Map<string, number[]>();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value: unknown, max = 2000) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function getClientIp(req: Request) {
  // Render and common reverse proxies set x-forwarded-for. Use the first
  // address supplied by the trusted edge; x-real-ip is the fallback.
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || req.headers.get("x-real-ip")?.trim()
    || "unknown";
}

async function isRateLimited(ip: string) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && supabaseKey) {
    const ipHash = createHash("sha256").update(ip).digest("hex");
    const response = await fetch(`${supabaseUrl}/rest/v1/rpc/check_enquiry_rate_limit`, {
      method: "POST",
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        p_ip_hash: ipHash,
        p_window_seconds: WINDOW_SECONDS,
        p_max_requests: MAX_PER_WINDOW,
      }),
      cache: "no-store",
    });
    if (!response.ok) {
      console.error("[enquiry] shared rate-limit check failed", response.status, await response.text());
      throw new Error("Rate-limit service unavailable");
    }
    return (await response.json()) === true;
  }

  // Local development fallback only. Production must use the shared store.
  if (process.env.NODE_ENV === "production") {
    throw new Error("Supabase is required for production enquiry handling");
  }
  const now = Date.now();
  const recent = (localHits.get(ip) ?? []).filter((time) => now - time < WINDOW_SECONDS * 1000);
  recent.push(now);
  localHits.set(ip, recent);
  if (localHits.size > 5000) localHits.clear();
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: silently accept and discard automated submissions.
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

  const ip = getClientIp(req);
  try {
    if (await isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please try again in a minute." },
        { status: 429 }
      );
    }
  } catch (error) {
    console.error("[enquiry] rate-limit service unavailable", error);
    return NextResponse.json(
      { ok: false, error: "Enquiries are temporarily unavailable. Please use the official WhatsApp contact." },
      { status: 503 }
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
        cache: "no-store",
      });
      stored = res.ok;
      if (!res.ok) {
        console.error("[enquiry] Supabase insert failed", res.status, await res.text());
      }
    } catch (err) {
      console.error("[enquiry] Supabase request error", err);
    }
  }

  if (!stored) {
    // Never report success for a lead that was not durably stored.
    return NextResponse.json(
      { ok: false, error: "Your enquiry could not be saved. Please contact the band on WhatsApp." },
      { status: 503 }
    );
  }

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
            `Name: ${name}`,
            `Email: ${email}`,
            record.phone ? `Phone: ${record.phone}` : null,
            record.company_name ? `Company: ${record.company_name}` : null,
            record.package ? `Package: ${record.package}` : null,
            record.tier ? `Tier: ${record.tier}` : null,
            record.event_type ? `Type: ${record.event_type}` : null,
            record.event_date ? `Date: ${record.event_date}` : null,
            record.location ? `Where: ${record.location}` : null,
            message ? `\\n${message}` : null,
          ].filter(Boolean).join("\\n"),
        }),
      });
      if (!response.ok) console.error("[enquiry] notification webhook failed", response.status);
    } catch (err) {
      console.error("[enquiry] notification webhook failed", err);
    }
  }

  return NextResponse.json({ ok: true, stored: true, kind });
}

export async function GET() {
  return NextResponse.json({ ok: false, error: "Method not allowed" }, { status: 405 });
}
