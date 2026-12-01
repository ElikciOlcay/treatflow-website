// Die Standalone-Fassung trägt ihre Schriftdaten in sich und liest nichts von der Platte.
// So läuft die Route auf Vercel ohne mitgelieferte Schriftdateien.
import PDFDocument from "pdfkit/js/pdfkit.standalone.js";
import { calculatePrice, formatEuro, sanitizePriceInput, utilizationScenarios, type PriceInput } from "@/lib/preisrechner";

/**
 * Preisblatt als PDF (A4) für den Preisrechner. Läuft nur auf dem Server.
 * Nutzt die Standardschrift Helvetica, damit keine Schriftdateien mitgeliefert werden müssen.
 */

const INDIGO = "#4f46e5";
const INDIGO_LIGHT = "#e0e7ff";
const DARK = "#111827";
const TEXT = "#374151";
const MUTED = "#6b7280";
const LINE = "#e5e7eb";
const SOFT = "#f9fafb";

const PAGE_WIDTH = 595.28;
const MARGIN = 48;
const CONTENT = PAGE_WIDTH - 2 * MARGIN;
/** Zeilenhöhe der Tabellen; so passt das Blatt mit Preisvergleich auf eine Seite. */
const ROW = 17;

export type PriceSheetOptions = {
  studioName?: string | null;
  /** Für Tests: festes Datum */
  date?: Date;
};

function cleanName(value: string | null | undefined): string | null {
  if (!value) return null;
  // Nur druckbare Zeichen, die die Standardschrift darstellen kann
  const cleaned = value.replace(/[^\x20-\x7E -ÿ€–]/g, "").trim().slice(0, 80);
  return cleaned || null;
}

const hours = (value: number) => `${value.toLocaleString("de-DE", { maximumFractionDigits: 1 })} Std.`;

export function renderPriceSheetPdf(
  raw: Partial<Record<keyof PriceInput, unknown>>,
  options: PriceSheetOptions = {}
): Promise<Buffer> {
  const input = sanitizePriceInput(raw);
  const result = calculatePrice(raw);
  const scenarios = utilizationScenarios(raw);
  const studioName = cleanName(options.studioName);
  const date = (options.date ?? new Date()).toLocaleDateString("de-DE", {
    timeZone: "Europe/Vienna",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
  const vatLabel = input.vatRate > 0 ? `inkl. ${input.vatRate} % USt` : "ohne USt";

  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "A4",
      margin: MARGIN,
      info: {
        Title: studioName ? `Preisblatt – ${studioName}` : "Preisblatt",
        Author: "Treatflow",
        Subject: "Preiskalkulation für eine Behandlung",
      },
    });
    const chunks: Buffer[] = [];
    doc.on("data", (chunk: Buffer) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    // Kopf: Wortmarke links, Datum rechts
    doc.roundedRect(MARGIN, MARGIN, 20, 20, 5).fill(DARK);
    doc.font("Helvetica-Bold").fontSize(15).fillColor(DARK).text("treatflow.", MARGIN + 28, MARGIN + 3, { lineBreak: false });
    doc.font("Helvetica").fontSize(9).fillColor(MUTED).text(`Erstellt am ${date}`, MARGIN, MARGIN + 6, { width: CONTENT, align: "right" });

    let y = MARGIN + 48;
    doc.font("Helvetica-Bold").fontSize(24).fillColor(DARK).text("Dein Preisblatt", MARGIN, y);
    y += 30;
    doc
      .font("Helvetica")
      .fontSize(11)
      .fillColor(MUTED)
      .text(studioName ? `Preiskalkulation für ${studioName}` : "Preiskalkulation für eine Behandlung", MARGIN, y, { width: CONTENT });
    y += 22;

    // Ergebnis
    const heroHeight = 104;
    doc.roundedRect(MARGIN, y, CONTENT, heroHeight, 12).fill(INDIGO);
    doc.font("Helvetica").fontSize(10).fillColor(INDIGO_LIGHT).text("Mindestpreis für diese Behandlung", MARGIN + 24, y + 16);
    doc.font("Helvetica-Bold").fontSize(36).fillColor("#ffffff").text(formatEuro(result.minPriceGross), MARGIN + 24, y + 31, { lineBreak: false });
    doc.font("Helvetica").fontSize(10).fillColor(INDIGO_LIGHT).text(`${vatLabel} · ${input.durationMinutes} Minuten`, MARGIN + 24, y + 76);

    const rightX = MARGIN + CONTENT - 190;
    doc.font("Helvetica").fontSize(9).fillColor(INDIGO_LIGHT).text("Nötiger Stundensatz (netto)", rightX, y + 18, { width: 166, align: "right" });
    doc.font("Helvetica-Bold").fontSize(16).fillColor("#ffffff").text(formatEuro(result.hourlyRateNet), rightX, y + 30, { width: 166, align: "right" });
    doc.font("Helvetica").fontSize(9).fillColor(INDIGO_LIGHT).text("Behandlungen pro Monat", rightX, y + 56, { width: 166, align: "right" });
    doc
      .font("Helvetica-Bold")
      .fontSize(16)
      .fillColor("#ffffff")
      .text(Math.round(result.treatmentsPerMonth).toLocaleString("de-DE"), rightX, y + 68, { width: 166, align: "right" });
    y += heroHeight + 20;

    const heading = (title: string) => {
      doc.font("Helvetica-Bold").fontSize(11.5).fillColor(DARK).text(title, MARGIN, y);
      y += 18;
    };
    const row = (label: string, value: string, opts: { strong?: boolean; x?: number; width?: number } = {}) => {
      const x = opts.x ?? MARGIN;
      const width = opts.width ?? CONTENT;
      doc.font("Helvetica").fontSize(9.5).fillColor(TEXT).text(label, x, y, { width: width * 0.7, lineBreak: false });
      doc
        .font(opts.strong ? "Helvetica-Bold" : "Helvetica")
        .fontSize(9.5)
        .fillColor(opts.strong ? DARK : TEXT)
        .text(value, x, y, { width, align: "right", lineBreak: false });
      doc.moveTo(x, y + 13).lineTo(x + width, y + 13).lineWidth(0.5).strokeColor(LINE).stroke();
    };

    // Angaben: zwei Spalten in einem hellen Kasten
    heading("Deine Angaben");
    const inputs: [string, string][] = [
      ["Fixkosten pro Monat", formatEuro(input.fixedCosts, 0)],
      ["Gewünschtes Einkommen pro Monat", formatEuro(input.income, 0)],
      ["Arbeitstage pro Woche", input.workDaysPerWeek.toLocaleString("de-DE")],
      ["Stunden pro Tag", input.hoursPerDay.toLocaleString("de-DE")],
      ["Freie Wochen pro Jahr", input.weeksOff.toLocaleString("de-DE")],
      ["Auslastung", `${input.utilization.toLocaleString("de-DE")} %`],
      ["Dauer der Behandlung", `${input.durationMinutes.toLocaleString("de-DE")} Min.`],
      ["Material je Behandlung", formatEuro(input.materialCost)],
      ["Umsatzsteuer", input.vatRate > 0 ? `${input.vatRate.toLocaleString("de-DE")} %` : "keine"],
      ["Heutiger Preis", result.current ? formatEuro(result.current.priceGross) : "nicht angegeben"],
    ];
    const half = Math.ceil(inputs.length / 2);
    const boxHeight = half * ROW + 14;
    const boxTop = y - 4;
    doc.roundedRect(MARGIN, boxTop, CONTENT, boxHeight, 8).fill(SOFT);
    const colWidth = (CONTENT - 24 - 24) / 2;
    const startY = y + 5;
    inputs.forEach(([label, value], index) => {
      const column = index < half ? 0 : 1;
      y = startY + (index % half) * ROW;
      row(label, value, { x: MARGIN + 12 + column * (colWidth + 24), width: colWidth });
    });
    y = boxTop + boxHeight + 16;

    heading("So setzt sich der Preis zusammen");
    const breakdown: [string, string, boolean?][] = [
      ["Arbeitsstunden pro Monat", hours(result.workHoursPerMonth)],
      [`davon mit Behandlungen belegt (${input.utilization.toLocaleString("de-DE")} %)`, hours(result.billableHoursPerMonth)],
      ["Fixkosten + Einkommen pro Monat", formatEuro(result.targetPerMonth, 0)],
      ["Nötiger Stundensatz (netto)", formatEuro(result.hourlyRateNet)],
      [`Zeitanteil der Behandlung (${input.durationMinutes} Min.)`, formatEuro(result.minPriceNet - input.materialCost)],
      ["Material", formatEuro(input.materialCost)],
      ["Mindestpreis netto", formatEuro(result.minPriceNet)],
      [`Mindestpreis ${vatLabel}`, formatEuro(result.minPriceGross), true],
    ];
    for (const [label, value, strong] of breakdown) {
      row(label, value, { strong });
      y += ROW;
    }
    y += 10;

    if (result.current) {
      const c = result.current;
      heading("Vergleich mit deinem heutigen Preis");
      row("Heutiger Preis", formatEuro(c.priceGross));
      y += ROW;
      row(
        c.diffPerTreatment >= 0 ? "Je Behandlung über dem Mindestpreis" : "Je Behandlung unter dem Mindestpreis",
        formatEuro(Math.abs(c.diffPerTreatment))
      );
      y += ROW;
      row(c.diffPerMonth >= 0 ? "Spielraum pro Monat (netto)" : "Fehlbetrag pro Monat (netto)", formatEuro(Math.abs(c.diffPerMonth), 0), { strong: true });
      y += ROW;
      row(
        "Auslastung, ab der dein Preis reicht",
        c.breakEvenUtilization === null
          ? "Preis deckt das Material nicht"
          : c.breakEvenUtilization > 100
            ? "Mit dieser Arbeitszeit nicht erreichbar"
            : `${Math.ceil(c.breakEvenUtilization)} %`
      );
      y += ROW + 10;
    }

    heading("Mindestpreis je nach Auslastung");
    for (const scenario of scenarios) {
      row(
        `${scenario.utilization} % Auslastung · ${Math.round(scenario.treatmentsPerMonth)} Behandlungen pro Monat`,
        formatEuro(scenario.minPriceGross)
      );
      y += ROW;
    }

    // Fuß
    const footerY = 842 - MARGIN - 34;
    doc.moveTo(MARGIN, footerY).lineTo(MARGIN + CONTENT, footerY).lineWidth(0.5).strokeColor(LINE).stroke();
    doc
      .font("Helvetica")
      .fontSize(8)
      .fillColor(MUTED)
      .text(
        "Dieses Preisblatt ist eine Orientierungshilfe und ersetzt keine Steuer- oder Unternehmensberatung.",
        MARGIN,
        footerY + 8,
        { width: CONTENT, lineBreak: false }
      );
    doc
      .font("Helvetica")
      .fontSize(8)
      .fillColor(MUTED)
      .text("Erstellt mit dem Preisrechner von Treatflow · www.treatflow.io/preisrechner-kosmetikstudio", MARGIN, footerY + 20, {
        width: CONTENT,
        lineBreak: false,
      });

    doc.end();
  });
}
