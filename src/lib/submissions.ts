/** Shared by the waitlist and contact routes: spam checks, then delivery to the chosen destination. */
const MIN_FILL_MS = 2500;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
// Per server instance. Add a shared limit at the host or CDN if spam becomes a problem.
const recent = new Map<string, number[]>();

function limited(key: string) {
  const now = Date.now();
  if (recent.size > 5000) recent.clear();
  const hits = (recent.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(key, hits);
  return hits.length > MAX_PER_WINDOW;
}

const fail = (status: number, body: object) => Response.json({ saved: false, ...body }, { status });

type Validated = { entry: object | null; errors: object };

export async function receive(request: Request, form: "waitlist" | "contact", validate: (raw: Record<string, unknown>) => Validated) {
  let body: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > 20000) return fail(413, { reason: "too_large" });
    const parsed: unknown = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return fail(400, { reason: "invalid_request" });
  }

  // Bots fill the hidden field or submit instantly. They are told it was not saved, which is true.
  if (body.website || typeof body.elapsed !== "number" || body.elapsed < MIN_FILL_MS) return fail(400, { reason: "rejected" });

  const { entry, errors } = validate(body);
  if (!entry) return fail(422, { reason: "invalid", errors });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(`${form}:${ip}`)) return fail(429, { reason: "rate_limited" });

  const destination = process.env.FORMS_WEBHOOK_URL;
  const secret = process.env.FORMS_WEBHOOK_SECRET;
  if (!destination || !secret) {
    console.error(`${form} submission not saved: FORMS_WEBHOOK_URL or FORMS_WEBHOOK_SECRET is not set.`);
    return fail(503, { reason: "not_configured" });
  }
  try {
    // Google Apps Script cannot read request headers, so the secret travels in the body (over HTTPS).
    const response = await fetch(destination, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ form, ...entry, submittedAt: new Date().toISOString(), secret }),
      signal: AbortSignal.timeout(20000),
    });
    // Apps Script can answer 200 with an error page, so only an explicit { saved: true } counts.
    const result = await response.json().catch(() => null);
    if (!response.ok || result?.saved !== true) throw new Error(`destination answered ${response.status} ${result?.reason ?? "without confirming"}`);
  } catch (error) {
    console.error(`${form} submission not saved:`, error instanceof Error ? error.message : "unknown error");
    return fail(502, { reason: "not_saved" });
  }
  return Response.json({ saved: true });
}
