import { NextRequest, NextResponse } from "next/server";
import { renderPriceSheetPdf } from "@/lib/preisrechner-pdf";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Erzeugt das Preisblatt des Preisrechners als PDF. Der Rechner ruft das nach
 * dem Freischalten auf und schickt die Eingaben sowie den Studio-Namen aus dem
 * Formular mit. Es wird nichts gespeichert.
 */
export async function POST(request: NextRequest) {
  let body: { values?: unknown; studioName?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }
  const values = body.values && typeof body.values === "object" ? (body.values as Record<string, unknown>) : {};
  const studioName = typeof body.studioName === "string" ? body.studioName : null;

  try {
    const pdf = await renderPriceSheetPdf(values, { studioName });
    return new NextResponse(new Uint8Array(pdf), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="preisblatt-treatflow.pdf"',
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("[preisrechner] PDF konnte nicht erzeugt werden:", error);
    return NextResponse.json({ error: "Das PDF konnte nicht erzeugt werden." }, { status: 500 });
  }
}
