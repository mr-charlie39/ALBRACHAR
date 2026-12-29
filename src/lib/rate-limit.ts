import { NextResponse } from "next/server";

// In-memory per-IP token bucket. Suitable for a single-instance /
// serverless best-effort guard; swap for a shared store (e.g. Upstash)
// if traffic outgrows it.
const buckets = new Map<string, { count: number; resetAt: number }>();

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

/** Returns a 429 response when the limit is exceeded, else null. */
export function rateLimit(
  request: Request,
  bucket: string,
  limit: number,
  windowMs: number
): NextResponse | null {
  const now = Date.now();
  const key = `${bucket}:${clientIp(request)}`;
  const entry = buckets.get(key);
  if (!entry || entry.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return null;
  }
  entry.count += 1;
  if (entry.count > limit) {
    return NextResponse.json(
      { error: "Too many requests. Please try again shortly." },
      {
        status: 429,
        headers: {
          "Retry-After": String(Math.ceil((entry.resetAt - now) / 1000)),
        },
      }
    );
  }
  return null;
}

/** Reject cross-origin browser POSTs (CSRF / script spam from other sites). */
export function assertSameOrigin(request: Request): NextResponse | null {
  const origin = request.headers.get("origin");
  if (!origin) return null; // non-browser clients send no Origin
  try {
    if (new URL(origin).host !== new URL(request.url).host) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  } catch {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  return null;
}

/** Read a JSON body with a hard size cap. Returns { body } or { error }. */
export async function readJsonBody(
  request: Request,
  maxBytes: number
): Promise<
  { body: unknown; error?: never } | { body?: never; error: NextResponse }
> {
  const declared = Number(request.headers.get("content-length") ?? 0);
  if (declared > maxBytes) {
    return {
      error: NextResponse.json({ error: "Payload too large" }, { status: 413 }),
    };
  }
  const text = await request.text();
  if (new TextEncoder().encode(text).length > maxBytes) {
    return {
      error: NextResponse.json({ error: "Payload too large" }, { status: 413 }),
    };
  }
  try {
    return { body: JSON.parse(text) };
  } catch {
    return {
      error: NextResponse.json({ error: "Invalid JSON" }, { status: 400 }),
    };
  }
}
