interface ContactRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
  socket?: { remoteAddress?: string };
}

interface ContactResponse {
  status(code: number): ContactResponse;
  setHeader(name: string, value: string): void;
  json(payload: Record<string, unknown>): ContactResponse;
}

interface ContactDetails {
  name: string;
  email: string;
  service: string;
  budget: string;
  message: string;
}

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const RECIPIENT = "htechifyteam@gmail.com";
const SUBJECT = "New Project Inquiry - HTechify";
const RESEND_ENDPOINT = "https://api.resend.com/emails";
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const EMAIL_PATTERN = /^[a-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+\/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;
const rateLimits = new Map<string, RateLimitEntry>();

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function header(request: ContactRequest, name: string): string {
  const value = request.headers[name];
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

function cleanSingleLine(value: string): string {
  return value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();
}

function parseContactDetails(body: unknown): { details?: ContactDetails; error?: string } {
  if (!isRecord(body)) return { error: "Please submit the form again." };
  if (typeof body.name !== "string" || typeof body.email !== "string" ||
      typeof body.service !== "string" || typeof body.message !== "string") {
    return { error: "Please complete all required fields." };
  }
  if (body.budget !== undefined && typeof body.budget !== "string") {
    return { error: "Please check your form fields and try again." };
  }

  const name = cleanSingleLine(body.name);
  const email = cleanSingleLine(body.email);
  const service = cleanSingleLine(body.service);
  const budget = cleanSingleLine(typeof body.budget === "string" ? body.budget : "");
  const message = body.message
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .trim();

  if (!name || !email || !service || !message) {
    return { error: "Please complete all required fields." };
  }
  if (name.length > 120 || email.length > 254 || service.length > 100 ||
      budget.length > 100 || message.length > 5000) {
    return { error: "One or more fields are too long. Please shorten your message and try again." };
  }
  if (!EMAIL_PATTERN.test(email)) {
    return { error: "Please enter a valid email address." };
  }

  return { details: { name, email, service, budget, message } };
}

function isHoneypotFilled(body: unknown): boolean {
  return isRecord(body) && typeof body.website === "string" && body.website.trim().length > 0;
}

function clientKey(request: ContactRequest): string {
  const forwardedFor = header(request, "x-forwarded-for").split(",")[0].trim();
  return forwardedFor || request.socket?.remoteAddress || "unknown";
}

function consumeRateLimit(key: string, now: number): number {
  for (const [entryKey, entry] of rateLimits) {
    if (entry.resetAt <= now) rateLimits.delete(entryKey);
  }

  const current = rateLimits.get(key);
  if (!current || current.resetAt <= now) {
    rateLimits.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return 0;
  }
  if (current.count >= RATE_LIMIT_MAX) {
    return Math.max(1, Math.ceil((current.resetAt - now) / 1000));
  }
  current.count += 1;
  return 0;
}

function escapeHtml(value: string): string {
  const replacements: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;",
  };
  return value.replace(/[&<>"']/g, (character) => replacements[character]);
}

function renderEmail(details: ContactDetails, submittedAt: string): { html: string; text: string } {
  const rows: Array<[string, string]> = [
    ["Customer name", details.name],
    ["Customer email", details.email],
    ["Selected service", details.service],
    ["Budget", details.budget || "Not provided"],
    ["Project details", details.message],
    ["Submitted at", submittedAt],
  ];
  const htmlRows = rows.map(([label, value]) =>
    `<tr><th align="left" style="padding:10px 12px;border-bottom:1px solid #e5e7eb;color:#475569;vertical-align:top">${escapeHtml(label)}</th><td style="padding:10px 12px;border-bottom:1px solid #e5e7eb;color:#0f172a;white-space:pre-wrap">${escapeHtml(value).replace(/\n/g, "<br>")}</td></tr>`,
  ).join("");
  const text = [
    SUBJECT,
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
  ].join("\n");

  return {
    html: `<div style="font-family:Arial,sans-serif;max-width:680px;margin:0 auto;color:#0f172a"><h2 style="margin:0 0 16px">New project inquiry</h2><table role="presentation" style="width:100%;border-collapse:collapse">${htmlRows}</table></div>`,
    text,
  };
}

function environment(): Record<string, string | undefined> {
  return (globalThis as typeof globalThis & {
    process?: { env?: Record<string, string | undefined> };
  }).process?.env ?? {};
}

function respond(response: ContactResponse, status: number, body: Record<string, unknown>): void {
  response.status(status).json(body);
}

export default async function handler(request: ContactRequest, response: ContactResponse): Promise<void> {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    respond(response, 405, { error: "Method not allowed." });
    return;
  }

  if (!header(request, "content-type").toLowerCase().includes("application/json")) {
    respond(response, 415, { error: "Please submit the form using the website." });
    return;
  }

  let body = request.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      respond(response, 400, { error: "Please submit the form again." });
      return;
    }
  }

  const parsed = parseContactDetails(body);
  if (!parsed.details) {
    respond(response, 400, { error: parsed.error ?? "Please check your form fields and try again." });
    return;
  }
  if (isHoneypotFilled(body)) {
    respond(response, 400, { error: "Unable to submit your message. Please try again." });
    return;
  }

  const env = environment();
  const apiKey = env.RESEND_API_KEY;
  const from = env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    respond(response, 503, { error: "Email service is temporarily unavailable. Please try again later or contact us on WhatsApp." });
    return;
  }

  const retryAfter = consumeRateLimit(clientKey(request), Date.now());
  if (retryAfter > 0) {
    response.setHeader("Retry-After", String(retryAfter));
    respond(response, 429, { error: "Too many messages were submitted. Please wait a little while and try again." });
    return;
  }

  const submittedAt = `${new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "long",
    timeZone: "UTC",
  }).format(new Date())} (UTC)`;
  const email = renderEmail(parsed.details, submittedAt);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);

  try {
    const providerResponse = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [RECIPIENT],
        reply_to: parsed.details.email,
        subject: SUBJECT,
        ...email,
      }),
      signal: controller.signal,
    });

    if (!providerResponse.ok) {
      console.error("Resend rejected the contact email with status", providerResponse.status);
      respond(response, 502, { error: "We could not send your message right now. Please try again later." });
      return;
    }

    const providerResult: unknown = await providerResponse.json();
    if (!isRecord(providerResult) || typeof providerResult.id !== "string" || !providerResult.id) {
      console.error("Resend returned a successful status without an email ID.");
      respond(response, 502, { error: "We could not confirm delivery. Please try again later." });
      return;
    }

    respond(response, 200, { success: true });
  } catch (error) {
    console.error("Resend contact email request failed", error instanceof Error ? error.message : "Unknown transport error");
    respond(response, 502, { error: "We could not send your message right now. Please try again later." });
  } finally {
    clearTimeout(timeout);
  }
}
