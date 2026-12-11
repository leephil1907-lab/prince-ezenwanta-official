"use client";

import { useState } from "react";

type Status = { state: "idle" | "sending" | "ok" | "error"; message?: string };

const EVENT_TYPES = [
  "Wedding",
  "Coronation / title-taking",
  "Cultural festival",
  "Private celebration",
  "Corporate / launch",
  "Media / interview",
  "Other",
];

/**
 * Booking enquiry form.
 * POSTs to /api/enquiry, which validates, rate-limits and stores the enquiry in
 * Render PostgreSQL, then emails management when SMTP is configured.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus({ state: "sending" });

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      // A proxy error, a 502 or a rate-limit page is HTML, not JSON. Parsing it
      // blindly threw "Unexpected token '<'" straight at the visitor, which
      // reads like a broken website rather than a failed send.
      const json = (await res.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;
      if (!res.ok || !json?.ok) {
        throw new Error(json?.error ?? "The message could not be sent just now.");
      }
      setStatus({
        state: "ok",
        message: "Your enquiry has been saved. For urgent confirmation, contact the band directly on WhatsApp.",
      });
      form.reset();
    } catch (error) {
      setStatus({
        state: "error",
        message:
          error instanceof Error ? error.message : "The form could not be sent just now. Please message the band on WhatsApp or email instead.",
      });
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="form-row">
        <div className="field">
          <label htmlFor="name">Your name *</label>
          <input id="name" name="name" type="text" required autoComplete="name" placeholder="Full name" />
        </div>
        <div className="field">
          <label htmlFor="email">Email *</label>
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="phone">Phone / WhatsApp</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+234…" />
        </div>
        <div className="field">
          <label htmlFor="date">Event date</label>
          <input id="date" name="date" type="date" />
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="type">Event type</label>
          <select id="type" name="type" defaultValue="">
            <option value="" disabled>
              Select…
            </option>
            {EVENT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="location">Venue / city</label>
          <input id="location" name="location" type="text" placeholder="e.g. Obiaruku, Delta State" />
        </div>
      </div>

      <div className="field">
        <label htmlFor="message">Tell us about the event *</label>
        <textarea
          id="message"
          name="message"
          required
          placeholder="Event details, expected audience, and anything the band should know."
        />
      </div>

      {/* honeypot — visually clipped rather than pushed off-canvas, which
          would otherwise widen the page on some mobile browsers */}
      <div className="hp-field" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button className="btn btn-solid btn-block" type="submit" disabled={status.state === "sending"}>
        <span>{status.state === "sending" ? "Sending…" : "Send enquiry"}</span>
      </button>

      {status.state === "ok" && (
        <p className="form-status" data-state="ok" role="status">
          {status.message}
        </p>
      )}
      {status.state === "error" && (
        <p className="form-status" data-state="error" role="alert">
          {status.message}
        </p>
      )}

      <p className="form-note">
        Your details are stored privately for this enquiry and are accessible only to authorised band management. They are used to reply to you and for nothing else.
      </p>
    </form>
  );
}
