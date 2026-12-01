import type { NextRequest, NextResponse } from "next/server";
import { APP_BASE_URL } from "@/app/i18n/market-access";
import {
  VISITOR_COOKIE_NAME,
  hasMarketingConsentCookie,
  parseVisitorToken,
  signForwardedVisit,
  signLeadToken,
} from "@/lib/lead-revisit/visitor-token";

/**
 * Lead-Revisit-Tracking, Stufe 2: Wer einen Scan macht, ein PDF lädt oder eine
 * Demo anfragt, wird der App als Interessent gemeldet und bekommt das Cookie
 * `tf_visitor` mit seiner Interessenten-Kennung. Nur mit Marketing-Einwilligung
 * im Cookie-Banner. Registrierte Studios behalten ihr Studio-Cookie.
 */

const COOKIE_MAX_AGE = 60 * 60 * 24 * 180;

export type LeadPayload = {
  source: "scan" | "download" | "demo";
  email?: string;
  name?: string;
  studioName?: string;
  phone?: string;
  scanId?: string;
  /** Auslöser, z. B. Name des PDFs */
  detail?: string;
  locale?: string;
};

/**
 * Meldet den Interessenten an die App und setzt bei Erfolg das Cookie auf der
 * Antwort. Wirft nie; ohne Einwilligung, ohne Secret oder bei Fehlern passiert nichts.
 */
export async function identifyLead(
  request: NextRequest,
  response: NextResponse,
  payload: LeadPayload
): Promise<void> {
  try {
    const secret = process.env.TF_VISITOR_SECRET?.trim();
    if (!secret) return;
    if (!hasMarketingConsentCookie(request.cookies.get("CookieConsent")?.value)) return;

    const existingToken = request.cookies.get(VISITOR_COOKIE_NAME)?.value;
    const existing = parseVisitorToken(existingToken, secret);
    if (existing?.kind === "studio") return;

    const body = JSON.stringify({ ...payload, existingToken: existing ? existingToken : undefined });
    const timestamp = Date.now();
    const res = await fetch(`${APP_BASE_URL}/api/internal/website-lead`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-tf-timestamp": String(timestamp),
        "x-tf-signature": signForwardedVisit(timestamp, body, secret),
      },
      body,
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return;
    const data = (await res.json().catch(() => null)) as { leadId?: unknown } | null;
    const leadId = data?.leadId;
    if (typeof leadId !== "string" || !/^[0-9a-f-]{36}$/i.test(leadId)) return;

    const host = request.nextUrl.hostname;
    const onTreatflow = host === "treatflow.io" || host.endsWith(".treatflow.io");
    response.cookies.set(VISITOR_COOKIE_NAME, signLeadToken(leadId, secret), {
      path: "/",
      maxAge: COOKIE_MAX_AGE,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      ...(onTreatflow ? { domain: ".treatflow.io" } : {}),
    });
  } catch (error) {
    console.error("[lead-revisit] Interessent konnte nicht gemeldet werden:", error);
  }
}

/** Sprachversion aus dem Referer (z. B. /nl/… → nl), sonst de. */
export function localeFromReferer(request: NextRequest): string {
  try {
    const first = new URL(request.headers.get("referer") || "").pathname.split("/").filter(Boolean)[0];
    return first && /^[a-z]{2}$/.test(first) && ["en", "tr", "nl", "it", "pl", "es", "fr"].includes(first) ? first : "de";
  } catch {
    return "de";
  }
}
