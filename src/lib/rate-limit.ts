/**
 * A small in-memory limit per caller for public API routes: at most `max` calls per `windowMs`. It lives in one
 * server instance, so it slows a careless or hostile client down without promising a global limit.
 */
export function rateLimiter(max: number, windowMs: number) {
  const hits = new Map<string, { n: number; at: number }>()
  return (req: Request) => {
    const ip = (req.headers.get('x-forwarded-for') || 'x').split(',')[0].trim()
    const now = Date.now(), h = hits.get(ip)
    if (!h || now - h.at > windowMs) { hits.set(ip, { n: 1, at: now }); if (hits.size > 5000) hits.clear(); return true }
    h.n++
    return h.n <= max
  }
}
