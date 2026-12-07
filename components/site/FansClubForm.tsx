"use client";

import { useState } from "react";
import { FANS_CLUB } from "@/lib/site";

type Status = { state: "idle" | "sending" | "ok" | "error"; message?: string };

/** Membership application — posts to /api/enquiry with kind="fansclub". */
export function FansClubForm() {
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
        body: JSON.stringify({
          ...data,
          kind: "fansclub",
          message: `Fans club application — tier: ${data.tier ?? "Member"}. ${data.message ?? ""}`,
        }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Request failed");
      setStatus({
        state: "ok",
        message: "Your application has been received. The application has been saved. For urgent confirmation, contact the club on WhatsApp.",
      });
      form.reset();
    } catch (error) {
      setStatus({
        state: "error",
        message: error instanceof Error ? error.message : "Could not send your application. Please contact the club on WhatsApp.",
      });
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="form-row">
        <div className="field">
          <label htmlFor="f-name">Your name *</label>
          <input id="f-name" name="name" type="text" required autoComplete="name" placeholder="Full name" />
        </div>
        <div className="field">
          <label htmlFor="f-email">Email *</label>
          <input id="f-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="f-city">City / chapter</label>
          <input id="f-city" name="city" type="text" placeholder="e.g. Lagos, Abuja, London" />
        </div>
        <div className="field">
          <label htmlFor="f-tier">Membership</label>
          <select id="f-tier" name="tier" defaultValue="Member">
            {FANS_CLUB.tiers.map((tier) => (
              <option key={tier.name} value={tier.name}>
                {tier.name} — {tier.price}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="f-message">Anything to add?</label>
        <textarea id="f-message" name="message" placeholder="Optional — tell us how you found the band." />
      </div>
      <div className="field" style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
        <label htmlFor="f-trap">Company</label>
        <input id="f-trap" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="btn btn-solid btn-block" type="submit" disabled={status.state === "sending"}>
        <span>{status.state === "sending" ? "Sending…" : "Join the fans club"}</span>
      </button>
      {status.state === "ok" && <p className="form-status" data-state="ok" role="status">{status.message}</p>}
      {status.state === "error" && <p className="form-status" data-state="error" role="alert">{status.message}</p>}
    </form>
  );
}
