import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Erkennungs-Cookie, das die App (tfv2) nach Registrierung und Login setzt:
 * `<studio_id>.<HMAC-SHA256>`. Dieselbe Logik liegt in
 * tfv2/app/lib/lead-revisit/visitor-token.ts.
 */
export const VISITOR_COOKIE_NAME = "tf_visitor";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const TOKEN_CONTEXT = "tf_visitor:v1:";
const FORWARD_CONTEXT = "tf_visit_forward:v1:";

function hmac(secret: string, value: string): Buffer {
  return createHmac("sha256", secret).update(value).digest();
}

/** Liefert die studio_id, wenn die Signatur stimmt, sonst null. */
export function verifyVisitorToken(
  token: string | null | undefined,
  secret: string | null | undefined
): string | null {
  if (!token || !secret) return null;
  const dot = token.indexOf(".");
  if (dot <= 0) return null;
  const studioId = token.slice(0, dot);
  if (!UUID.test(studioId)) return null;
  const given = Buffer.from(token.slice(dot + 1), "base64url");
  const expected = hmac(secret, TOKEN_CONTEXT + studioId);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  return studioId.toLowerCase();
}

/** Interessent ohne Konto (Stufe 2): `l-<lead_id>.<HMAC-SHA256>`. */
const LEAD_PREFIX = "l-";

export function signLeadToken(leadId: string, secret: string): string {
  return `${LEAD_PREFIX}${leadId}.${hmac(secret, `${TOKEN_CONTEXT}lead:${leadId}`).toString("base64url")}`;
}

export type VisitorIdentity = { kind: "studio" | "lead"; id: string };

/** Erkennt Studio- und Interessenten-Cookies; null bei fehlender oder falscher Signatur. */
export function parseVisitorToken(
  token: string | null | undefined,
  secret: string | null | undefined
): VisitorIdentity | null {
  if (!token || !secret) return null;
  if (!token.startsWith(LEAD_PREFIX)) {
    const studioId = verifyVisitorToken(token, secret);
    return studioId ? { kind: "studio", id: studioId } : null;
  }
  const rest = token.slice(LEAD_PREFIX.length);
  const dot = rest.indexOf(".");
  if (dot <= 0) return null;
  const leadId = rest.slice(0, dot);
  if (!UUID.test(leadId)) return null;
  const given = Buffer.from(rest.slice(dot + 1), "base64url");
  const expected = hmac(secret, `${TOKEN_CONTEXT}lead:${leadId}`);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  return { kind: "lead", id: leadId.toLowerCase() };
}

export function isUuid(value: unknown): value is string {
  return typeof value === "string" && UUID.test(value);
}

/** Signatur für die Weiterleitung an die App (Server zu Server). */
export function signForwardedVisit(timestamp: number, body: string, secret: string): string {
  return hmac(secret, `${FORWARD_CONTEXT}${timestamp}.${body}`).toString("hex");
}

/** Cookiebot-Cookie `CookieConsent`: nur true, wenn Marketing zugestimmt wurde. */
export function hasMarketingConsentCookie(raw: string | null | undefined): boolean {
  if (!raw) return false;
  let value = raw;
  try {
    value = decodeURIComponent(raw);
  } catch {
    // Wert ist oft schon unkodiert
  }
  if (value === "-1" || value === "0") return false;
  return /(?:^|[^\w])marketing\s*:\s*true(?:[^\w]|$)/i.test(value);
}
