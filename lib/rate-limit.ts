/**
 * Tiny in-memory rate limiter.
 *
 * Good enough for a single-region deployment and low traffic. For anything
 * serious, swap for Upstash Redis (@upstash/ratelimit) — same interface.
 */

type Bucket = { count: number; resetAt: number }
const buckets = new Map<string, Bucket>()

export function rateLimit(key: string, opts: { limit: number; windowMs: number }): boolean {
  const now = Date.now()
  const existing = buckets.get(key)
  if (!existing || existing.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + opts.windowMs })
    return true
  }
  if (existing.count >= opts.limit) return false
  existing.count += 1
  return true
}

/** Extracts a best-effort client IP from the request headers. */
export function clientIp(req: Request): string {
  const xf = req.headers.get("x-forwarded-for")
  if (xf) return xf.split(",")[0].trim()
  const real = req.headers.get("x-real-ip")
  if (real) return real
  return "unknown"
}
