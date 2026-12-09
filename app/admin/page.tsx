import type { Metadata } from "next";
import { db } from "@/lib/db";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export const metadata: Metadata = {
  title: "Private enquiry inbox",
  robots: { index: false, follow: false, noarchive: true },
};

type Enquiry = {
  id: string;
  kind: string;
  name: string;
  email: string;
  phone: string | null;
  event_date: string | null;
  event_type: string | null;
  location: string | null;
  tier: string | null;
  message: string;
  created_at: string;
};

type Result =
  | { ok: true; rows: Enquiry[] }
  | { ok: false; error: string };

/**
 * The inbox reads the database on every request, so an unconfigured or
 * unreachable database must produce a readable message here rather than a
 * stack trace — this page is opened over a phone tether by a band manager,
 * usually in a hurry.
 */
async function loadEnquiries(): Promise<Result> {
  if (!process.env.DATABASE_URL) {
    return {
      ok: false,
      error:
        "DATABASE_URL is not configured for this service. Enquiries are still accepted on the website and reach the band by email or in the server log.",
    };
  }

  try {
    const result = await db.query<Enquiry>(
      `select id, kind, name, email, phone, event_date, event_type,
              location, tier, message, created_at
         from public.enquiries
        order by created_at desc
        limit 100`,
    );
    return { ok: true, rows: result.rows };
  } catch (error) {
    console.error("[admin] enquiry inbox query failed", error);
    return {
      ok: false,
      error:
        "The database could not be read just now. Check that the Render PostgreSQL instance is running and that migrations have been applied.",
    };
  }
}

export default async function AdminPage() {
  const result = await loadEnquiries();

  return (
    <main style={{ minHeight: "100vh", padding: "110px max(5vw, 20px) 60px", background: "#100d0b", color: "#f5ead8" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <p style={{ color: "#c9a45d", letterSpacing: ".18em", textTransform: "uppercase", fontSize: 11 }}>
          Private administration
        </p>
        <h1 style={{ fontSize: "clamp(30px, 5vw, 48px)", margin: "14px 0" }}>Enquiry inbox</h1>

        {result.ok ? (
          <>
            <p style={{ color: "#b9ad9c", marginBottom: 28 }}>
              Latest {result.rows.length} saved {result.rows.length === 1 ? "enquiry" : "enquiries"}. This page is not
              linked from the public website.
            </p>
            {result.rows.length === 0 ? (
              <p>No enquiries have been received yet.</p>
            ) : (
              <div style={{ overflowX: "auto", border: "1px solid rgba(217,176,97,.2)", borderRadius: 12 }}>
                <table style={{ width: "100%", minWidth: 760, borderCollapse: "collapse", fontSize: 13 }}>
                  <thead>
                    <tr style={{ textAlign: "left", color: "#c9a45d", background: "#1b1511" }}>
                      {["Received", "Type", "Name / email", "Phone", "Event / tier", "Message"].map((heading) => (
                        <th key={heading} style={{ padding: 14, borderBottom: "1px solid rgba(217,176,97,.2)" }}>
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {result.rows.map((item) => (
                      <tr key={item.id}>
                        <td style={{ padding: 14, verticalAlign: "top", borderBottom: "1px solid rgba(217,176,97,.1)", whiteSpace: "nowrap" }}>
                          {new Date(item.created_at).toLocaleString("en-NG", { timeZone: "Africa/Lagos" })}
                        </td>
                        <td style={{ padding: 14, verticalAlign: "top", borderBottom: "1px solid rgba(217,176,97,.1)" }}>
                          {item.kind}
                        </td>
                        <td style={{ padding: 14, verticalAlign: "top", borderBottom: "1px solid rgba(217,176,97,.1)" }}>
                          <strong>{item.name}</strong>
                          <br />
                          <a href={`mailto:${item.email}`} style={{ color: "#d9b061" }}>
                            {item.email}
                          </a>
                        </td>
                        <td style={{ padding: 14, verticalAlign: "top", borderBottom: "1px solid rgba(217,176,97,.1)" }}>
                          {item.phone ?? "—"}
                        </td>
                        <td style={{ padding: 14, verticalAlign: "top", borderBottom: "1px solid rgba(217,176,97,.1)" }}>
                          {[item.event_type, item.event_date, item.location, item.tier].filter(Boolean).join(" · ") || "—"}
                        </td>
                        <td
                          style={{
                            padding: 14,
                            verticalAlign: "top",
                            borderBottom: "1px solid rgba(217,176,97,.1)",
                            whiteSpace: "pre-wrap",
                            minWidth: 220,
                          }}
                        >
                          {item.message || "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        ) : (
          <div
            role="alert"
            style={{
              marginTop: 24,
              maxWidth: 640,
              padding: "18px 20px",
              borderLeft: "3px solid #c9a45d",
              background: "#1b1511",
              borderRadius: "0 10px 10px 0",
              lineHeight: 1.7,
              color: "#e7dcc8",
            }}
          >
            {result.error}
            <div style={{ marginTop: 14, fontSize: 13, color: "#b9ad9c" }}>
              Urgent enquiries can be answered directly:{" "}
              <a href={`mailto:${SITE.email}`} style={{ color: "#d9b061" }}>
                {SITE.email}
              </a>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
