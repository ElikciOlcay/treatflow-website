import { after, NextRequest, NextResponse } from "next/server";
import { APP_BASE_URL } from "@/app/i18n/market-access";
import { resolveVisitPage } from "@/lib/lead-revisit/pages";
import {
  VISITOR_COOKIE_NAME,
  hasMarketingConsentCookie,
  signForwardedVisit,
  verifyVisitorToken,
} from "@/lib/lead-revisit/visitor-token";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Lead-Revisit-Tracking: erkennt registrierte Studios am Cookie `tf_visitor`
 * (gesetzt von der App) und meldet den Besuch an die App, die ihn speichert.
 * Fehlende oder ungültige Cookies und fehlende Einwilligung werden still
 * ignoriert; die Antwort ist immer leer.
 */
export async function POST(request: NextRequest) {
  const empty = new NextResponse(null, { status: 204 });
  const secret = process.env.TF_VISITOR_SECRET?.trim();
  if (!secret) return empty;

  if (!hasMarketingConsentCookie(request.cookies.get("CookieConsent")?.value)) return empty;

  const token = request.cookies.get(VISITOR_COOKIE_NAME)?.value;
  if (!verifyVisitorToken(token, secret)) return empty;

  let path: unknown;
  try {
    path = (await request.json())?.path;
  } catch {
    return empty;
  }
  const page = resolveVisitPage(typeof path === "string" ? path : null);
  if (!page) return empty;

  const body = JSON.stringify({ token, pageKey: page.pageKey, path: page.path, locale: page.locale });
  const timestamp = Date.now();

  // Nach der Antwort senden, damit der Seitenaufruf nicht auf die App wartet.
  after(async () => {
    try {
      await fetch(`${APP_BASE_URL}/api/internal/website-visit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-tf-timestamp": String(timestamp),
          "x-tf-signature": signForwardedVisit(timestamp, body, secret),
        },
        body,
        signal: AbortSignal.timeout(8000),
      });
    } catch (error) {
      console.error("[lead-revisit] Weiterleitung fehlgeschlagen:", error);
    }
  });

  return empty;
}
