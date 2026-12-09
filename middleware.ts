import { NextRequest, NextResponse } from "next/server";

/**
 * Constant-time string comparison.
 *
 * Middleware runs on the edge runtime, where `node:crypto` is not available
 * (importing it fails the build), so this accumulates the difference across
 * every character with a plain Web-standard UTF-8 encoder instead of
 * short-circuiting on the first mismatch. The length is compared as well, but
 * only folded into the result rather than returned early.
 */
function equalSecret(actual: string, expected: string) {
  const enc = new TextEncoder();
  const a = enc.encode(actual);
  const b = enc.encode(expected);
  let diff = a.length ^ b.length;
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i += 1) {
    diff |= (a[i] ?? 0) ^ (b[i] ?? 0);
  }
  return diff === 0;
}

function unauthorized() {
  return new NextResponse("Authentication required.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Private band administration", charset="UTF-8"',
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow, noarchive",
    },
  });
}

export function middleware(request: NextRequest) {
  /*
   * Prefetch must never be authenticated.
   *
   * Next's router (and Safari/Chrome speculative prefetch) will request a link
   * before the visitor clicks it. A 401 carrying WWW-Authenticate makes the
   * browser treat that as a challenge and pop its native credential dialog —
   * which is exactly what happened on the public homepage. Answering prefetches
   * with an empty 204 keeps the route private without ever challenging a
   * visitor who has not asked for it.
   */
  const isPrefetch =
    request.headers.get("next-router-prefetch") === "1" ||
    request.headers.get("purpose") === "prefetch" ||
    request.headers.get("x-purpose") === "prefetch" ||
    request.headers.get("x-moz") === "prefetch";

  if (isPrefetch) {
    return new NextResponse(null, {
      status: 204,
      headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" },
    });
  }

  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;

  if (!username || !password) {
    return new NextResponse("Admin access is not configured.", {
      status: 503,
      headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" },
    });
  }

  const authorization = request.headers.get("authorization") ?? "";
  if (!authorization.startsWith("Basic ")) return unauthorized();

  let decoded = "";
  try {
    decoded = Buffer.from(authorization.slice(6), "base64").toString("utf8");
  } catch {
    return unauthorized();
  }

  const separator = decoded.indexOf(":");
  if (separator < 1) return unauthorized();

  const suppliedUser = decoded.slice(0, separator);
  const suppliedPassword = decoded.slice(separator + 1);
  if (!equalSecret(suppliedUser, username) || !equalSecret(suppliedPassword, password)) {
    return unauthorized();
  }

  const response = NextResponse.next();
  response.headers.set("Cache-Control", "private, no-store, max-age=0");
  response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  return response;
}

export const config = {
  matcher: ["/admin/:path*"],
};
