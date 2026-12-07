import type { Metadata } from "next";
import { db } from "@/lib/db";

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

export default async function AdminPage() {
  const result = await db.query<Enquiry>(
    `select id, kind, name, email, phone, event_date, event_type,
            location, tier, message, created_at
       from public.enquiries
      order by created_at desc
      limit 100`,
  );

  return (
    <main style={{ minHeight: "100vh", padding: "110px max(5vw, 20px) 60px", background: "#100d0b", color: "#f5ead8" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <p style={{ color: "#c9a45d", letterSpacing: ".18em", textTransform: "uppercase", fontSize: 11 }}>
          Private administration
        </p>
        <h1 style={{ fontSize: "clamp(30px, 5vw, 48px)", margin: "14px 0" }}>Enquiry inbox</h1>
        <p style={{ color: "#b9ad9c", marginBottom: 28 }}>
          Latest {result.rows.length} saved enquiries. This page is not linked from the public website.
        </p>
        {result.rows.length === 0 ? (
          <p>No enquiries have been received yet.</p>
        ) : (
          <div style={{ overflowX: "auto", border: "1px solid rgba(217,176,97,.2)", borderRadius: 12 }}>
            <table style={{ width: "100%", minWidth: 760, borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ textAlign: "left", color: "#c9a45d", background: "#1b1511" }}>
                  {["Received", "Type", "Name / email", "Phone", "Event / tier", "Message"].map((heading) => (
                    <th key={heading} style={{ padding: 14, borderBottom: "1px solid rgba(217,176,97,.2)" }}>{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.rows.map((item) => (
                  <tr key={item.id}>
                    <td style={{ padding: 14, verticalAlign: "top", borderBottom: "1px solid rgba(217,176,97,.1)", whiteSpace: "nowrap" }}>
                      {new Date(item.created_at).toLocaleString("en-NG", { timeZone: "Africa/Lagos" })}
                    </td>
                    <td style={{ padding: 14, verticalAlign: "top", borderBottom: "1px solid rgba(217,176,97,.1)" }}>{item.kind}</td>
                    <td style={{ padding: 14, verticalAlign: "top", borderBottom: "1px solid rgba(217,176,97,.1)" }}>
                      <strong>{item.name}</strong><br />
                      <a href={`mailto:${item.email}`} style={{ color: "#d9b061" }}>{item.email}</a>
                    </td>
                    <td style={{ padding: 14, verticalAlign: "top", borderBottom: "1px solid rgba(217,176,97,.1)" }}>{item.phone ?? "—"}</td>
                    <td style={{ padding: 14, verticalAlign: "top", borderBottom: "1px solid rgba(217,176,97,.1)" }}>
                      {[item.event_type, item.event_date, item.location, item.tier].filter(Boolean).join(" · ") || "—"}
                    </td>
                    <td style={{ padding: 14, verticalAlign: "top", borderBottom: "1px solid rgba(217,176,97,.1)", whiteSpace: "pre-wrap", minWidth: 220 }}>
                      {item.message || "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
