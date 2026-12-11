import nodemailer, { type Transporter } from "nodemailer";
import { SITE } from "@/lib/site";

/**
 * Outgoing mail — Gmail SMTP.
 * ---------------------------------------------------------------------------
 * Deliberately optional. If the SMTP variables are absent the site boots and
 * behaves normally: an enquiry is still validated, rate-limited, stored and
 * logged, and the visitor still sees a success message. Only the notification
 * email is skipped. That way a missing app password can never take the site
 * down or lose a lead.
 *
 * `MAIL_FROM` must be the Gmail address you authenticate as. Gmail will
 * otherwise rewrite the From: header and SPF will fail.
 *
 * On the "verified sender" checkmark: a gmail.com address cannot display the
 * blue BIMI badge. That requires a domain you control, a DMARC policy at
 * enforcement, and a paid Verified Mark Certificate. See docs/EMAIL.md for
 * what is achievable now and what the upgrade path looks like.
 */

let cached: Transporter | null = null;
let warned = false;

export type MailConfig = {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
  fromName: string;
  to: string[];
};

function readConfig(): MailConfig | null {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();

  if (!user || !pass) {
    if (!warned) {
      console.info(
        "[mail] SMTP_USER / SMTP_PASS not set — notifications are off. " +
          "Enquiries are still stored and logged."
      );
      warned = true;
    }
    return null;
  }

  const port = Number(process.env.SMTP_PORT ?? 587);
  // 465 is implicit TLS; 587 upgrades with STARTTLS. Both are Gmail ports.
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === "true"
    : port === 465;

  const from = process.env.MAIL_FROM?.trim() || user;
  const to = (process.env.MAIL_TO?.trim() || user)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  return {
    host: process.env.SMTP_HOST?.trim() || "smtp.gmail.com",
    port,
    secure,
    user,
    pass,
    from,
    fromName: process.env.MAIL_FROM_NAME?.trim() || SITE.artist,
    to,
  };
}

function transporter(cfg: MailConfig): Transporter {
  if (cached) return cached;
  cached = nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    auth: { user: cfg.user, pass: cfg.pass },
    // Fail fast instead of hanging a serverless request for 2 minutes.
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
    pool: true,
    maxConnections: 2,
    maxMessages: 20,
  });
  return cached;
}

export function mailEnabled(): boolean {
  return readConfig() !== null;
}

// ---------------------------------------------------------------- templates

const KIND_LABEL: Record<string, string> = {
  booking: "Booking enquiry",
  fansclub: "Fans club application",
  partnership: "Partnership enquiry",
};

type EnquiryEmail = {
  kind: string;
  name: string;
  email: string;
  phone?: string | null;
  company_name?: string | null;
  package?: string | null;
  tier?: string | null;
  event_type?: string | null;
  event_date?: string | null;
  location?: string | null;
  message?: string | null;
  /** Database id, when the lead was persisted. Shown to the band for reference. */
  reference?: string | null;
};

function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Strip anything that can terminate a header line or break out of a quoted
 * display name. A visitor controls the name they type, and it is interpolated
 * into replyTo — so `"` and CR/LF are removed rather than trusted.
 */
function headerSafe(value: string, max = 120) {
  return value
    .replace(/[\r\n\t]/g, " ")
    .replace(/["\\<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

/** The notification that goes to the band's inbox. */
function notification(e: EnquiryEmail) {
  const rows: [string, string | null | undefined][] = [
    ["Reference", e.reference ? `#${e.reference}` : null],
    ["Name", e.name],
    ["Email", e.email],
    ["Phone", e.phone],
    ["Company", e.company_name],
    ["Package", e.package],
    ["Membership tier", e.tier],
    ["Event type", e.event_type],
    ["Event date", e.event_date],
    ["Location", e.location],
  ];

  const table = rows
    .filter(([, v]) => v && String(v).trim())
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 14px 6px 0;color:#6b6b74;font-size:13px;white-space:nowrap">${k}</td>` +
        `<td style="padding:6px 0;color:#17171a;font-size:14px"><strong>${esc(String(v))}</strong></td></tr>`
    )
    .join("");

  const body = e.message?.trim()
    ? `<div style="margin-top:18px;padding:16px 18px;background:#f6f4ef;border-left:3px solid #d4a017;border-radius:0 8px 8px 0">
         <div style="font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#8a7611;margin-bottom:8px">Message</div>
         <div style="color:#2b2b30;font-size:14px;line-height:1.65;white-space:pre-wrap">${esc(e.message)}</div>
       </div>`
    : "";

  const label = KIND_LABEL[e.kind] ?? "Website enquiry";

  return {
    subject: `${label} — ${headerSafe(e.name)}${e.reference ? ` (#${headerSafe(e.reference, 40)})` : ""}`,
    html: `<!doctype html><html><body style="margin:0;padding:0;background:#efece4">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#efece4;padding:28px 0">
        <tr><td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:14px;overflow:hidden;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif">
            <tr><td style="background:#0e0e10;padding:22px 26px">
              <div style="color:#d4a017;font-size:11px;letter-spacing:.22em;text-transform:uppercase">${esc(SITE.artist)}</div>
              <div style="color:#f5f1e8;font-size:19px;margin-top:6px;font-family:Georgia,serif">${esc(label)}</div>
            </td></tr>
            <tr><td style="padding:24px 26px">
              <table role="presentation" cellpadding="0" cellspacing="0">${table}</table>
              ${body}
              <div style="margin-top:22px;padding-top:18px;border-top:1px solid #e6e2d8;font-size:12.5px;color:#6b6b74;line-height:1.7">
                Reply directly to this email — the visitor's address is set as the reply-to.
              </div>
            </td></tr>
            <tr><td style="background:#f6f4ef;padding:14px 26px;font-size:11.5px;color:#8b8b93">
              Sent automatically from ${esc(SITE.url)} · ${esc(SITE.name)}
            </td></tr>
          </table>
        </td></tr>
      </table></body></html>`,
    text:
      `${label}\n\n` +
      rows
        .filter(([, v]) => v && String(v).trim())
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n") +
      (e.message?.trim() ? `\n\nMessage:\n${e.message}` : "") +
      `\n\nReply directly to this email.\n`,
  };
}

/** The acknowledgement the visitor receives. */
function acknowledgement(e: EnquiryEmail) {
  const label = KIND_LABEL[e.kind] ?? "your message";
  return {
    subject: `We have your message — ${SITE.artist}`,
    html: `<!doctype html><html><body style="margin:0;padding:0;background:#efece4">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#efece4;padding:28px 0">
        <tr><td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:14px;overflow:hidden;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif">
            <tr><td style="background:#0e0e10;padding:26px">
              <div style="color:#d4a017;font-size:11px;letter-spacing:.22em;text-transform:uppercase">${esc(SITE.name)}</div>
              <div style="color:#f5f1e8;font-size:21px;margin-top:8px;font-family:Georgia,serif">Thank you, ${esc(e.name.split(" ")[0])}</div>
            </td></tr>
            <tr><td style="padding:24px 26px;color:#2b2b30;font-size:14.5px;line-height:1.75">
              <p style="margin:0 0 14px">Your ${esc(label.toLowerCase())} has reached the band. Management reads every message and will reply to this address directly.</p>
              <p style="margin:0 0 14px">If it is urgent — a date that is close, or a change to something you already sent — message the band on WhatsApp instead of replying here.</p>
              <p style="margin:0">You do not need to do anything else.</p>
            </td></tr>
            <tr><td style="background:#f6f4ef;padding:16px 26px;font-size:12px;color:#6b6b74;line-height:1.7">
              ${esc(SITE.name)} · ${esc(SITE.address.street)}, ${esc(SITE.address.locality)}, ${esc(SITE.address.region)}, Nigeria
            </td></tr>
          </table>
        </td></tr>
      </table></body></html>`,
    text:
      `Thank you, ${e.name.split(" ")[0]}.\n\n` +
      `Your ${label.toLowerCase()} has reached the band. Management will reply to this address directly.\n\n` +
      `If it is urgent, message the band on WhatsApp.\n\n— ${SITE.name}`,
  };
}

// ------------------------------------------------------------------- sending

/**
 * Send the band's notification and the visitor's acknowledgement.
 * Returns which of the two went out; never throws.
 */
export async function sendEnquiryEmails(e: EnquiryEmail): Promise<{
  notified: boolean;
  acknowledged: boolean;
}> {
  const cfg = readConfig();
  if (!cfg) return { notified: false, acknowledged: false };

  const tx = transporter(cfg);
  const result = { notified: false, acknowledged: false };

  // 1. the band
  try {
    const mail = notification(e);
    await tx.sendMail({
      from: `"${cfg.fromName}" <${cfg.from}>`,
      to: cfg.to,
      // Both parts are visitor-supplied, so neither may contain characters
      // that can close the display name or start a new header.
      replyTo: `"${headerSafe(e.name)}" <${headerSafe(e.email, 180)}>`,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
      headers: { "X-Entity-Ref-ID": `enquiry-${Date.now()}` },
    });
    result.notified = true;
  } catch (err) {
    console.error("[mail] notification failed", err);
  }

  // 2. the visitor. Only if they look like a real address and it is not the
  //    band's own inbox (avoids a loop when the band tests the form).
  const isOwn = cfg.to.some((t) => t.toLowerCase() === e.email.toLowerCase());
  if (!isOwn) {
    try {
      const mail = acknowledgement(e);
      await tx.sendMail({
        from: `"${cfg.fromName}" <${cfg.from}>`,
        to: e.email,
        replyTo: cfg.from,
        subject: mail.subject,
        text: mail.text,
        html: mail.html,
      });
      result.acknowledged = true;
    } catch (err) {
      console.error("[mail] acknowledgement failed", err);
    }
  }

  return result;
}

/** Used by /api/health to report whether mail is wired up. */
export function mailStatus() {
  const cfg = readConfig();
  return {
    enabled: Boolean(cfg),
    host: cfg?.host ?? null,
    from: cfg?.from ?? null,
    recipients: cfg?.to?.length ?? 0,
  };
}
