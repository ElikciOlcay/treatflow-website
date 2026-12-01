import { NextRequest, NextResponse } from "next/server";
import { identifyLead, localeFromReferer } from "@/lib/lead-revisit/identify";
import { isUuid } from "@/lib/lead-revisit/visitor-token";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Nach einem erfolgreichen Website-Scan auf der Startseite: Besucher als
 * Interessent wiedererkennbar machen (Cookie `tf_visitor`). Der Aufruf kommt
 * nur mit Marketing-Einwilligung; der Server prüft sie zusätzlich. Antwort immer leer.
 */
export async function POST(request: NextRequest) {
  const response = new NextResponse(null, { status: 204 });
  let scanId: unknown;
  try {
    scanId = (await request.json())?.scanId;
  } catch {
    return response;
  }
  if (!isUuid(scanId)) return response;
  await identifyLead(request, response, { source: "scan", scanId, locale: localeFromReferer(request) });
  return response;
}
