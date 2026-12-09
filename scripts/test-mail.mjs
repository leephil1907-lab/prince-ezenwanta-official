#!/usr/bin/env node
/**
 * Verify the Gmail SMTP setup without touching the website.
 *
 *   node scripts/test-mail.mjs              send a test message
 *   node scripts/test-mail.mjs --check      authenticate and report only
 *
 * Reads the same variables the app reads, so if this works the site works.
 * Run it locally with the production values in .env, or from a Render shell.
 */

import nodemailer from "nodemailer";

const checkOnly = process.argv.includes("--check");

// Load .env if present (no dependency on Next's loader).
try {
  const { readFileSync } = await import("node:fs");
  for (const line of readFileSync(".env", "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) {
      process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  }
} catch {
  // no .env — rely on the real environment
}

const {
  SMTP_USER: user,
  SMTP_PASS: pass,
  SMTP_HOST: host = "smtp.gmail.com",
  SMTP_PORT: portRaw = "587",
  SMTP_SECURE: secureRaw,
  MAIL_FROM: fromRaw,
  MAIL_TO: toRaw,
  MAIL_FROM_NAME: fromName = "Prince Udorji Achuka — Official Website",
} = process.env;

if (!user || !pass) {
  console.error(
    "\n  SMTP_USER and SMTP_PASS are not set.\n\n" +
      "  SMTP_USER  your full Gmail address\n" +
      "  SMTP_PASS  a 16-character Google App Password (not your login password)\n\n" +
      "  Create one at https://myaccount.google.com/apppasswords\n" +
      "  It requires 2-Step Verification to be switched on first.\n"
  );
  process.exit(1);
}

const port = Number(portRaw);
const secure = secureRaw ? secureRaw === "true" : port === 465;
const from = fromRaw || user;
const to = (toRaw || user).split(",").map((s) => s.trim()).filter(Boolean);

if (pass.replace(/\s/g, "").length !== 16) {
  console.warn(
    `  Warning: the app password is ${pass.replace(/\s/g, "").length} characters. ` +
      "Google's are 16. If authentication fails, that is why."
  );
}

console.log(`  host      ${host}:${port}${secure ? " (implicit TLS)" : " (STARTTLS)"}`);
console.log(`  user      ${user}`);
console.log(`  from      ${from}`);
console.log(`  to        ${to.join(", ")}`);
console.log("");

const transport = nodemailer.createTransport({
  host,
  port,
  secure,
  auth: { user, pass },
  connectionTimeout: 15_000,
  greetingTimeout: 15_000,
  socketTimeout: 20_000,
});

try {
  await transport.verify();
  console.log("  ✓ authenticated and the connection is healthy");
} catch (err) {
  console.error(`  ✗ ${err.message}`);
  console.error(
    "\n  Common causes:\n" +
      "   • using the account password instead of an App Password\n" +
      "   • 2-Step Verification not enabled on the Google account\n" +
      "   • App Passwords blocked by a Workspace admin\n" +
      "   • outbound port 587 blocked by the host (try 465)\n"
  );
  process.exit(1);
}

if (checkOnly) {
  console.log("  --check given, not sending anything.");
  process.exit(0);
}

try {
  const info = await transport.sendMail({
    from: `"${fromName}" <${from}>`,
    to,
    subject: "SMTP test — Prince Udorji Achuka official website",
    text:
      "This is a test message from the website.\n\n" +
      "If you are reading it, the enquiry notifications will reach this inbox.",
    html: `<div style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;background:#0e0e10;color:#f5f1e8;padding:32px;border-radius:12px;max-width:520px">
      <div style="color:#d4a017;font-size:11px;letter-spacing:.22em;text-transform:uppercase">Mail check</div>
      <p style="font-size:16px;line-height:1.7;margin:14px 0 0">The website can send mail.<br>Enquiry notifications will reach this inbox.</p>
    </div>`,
  });
  console.log(`  ✓ test message accepted by Gmail (${info.messageId})`);
  console.log(`    Check ${to.join(", ")} — including the spam folder the first time.`);
} catch (err) {
  console.error(`  ✗ send failed: ${err.message}`);
  process.exit(1);
}
