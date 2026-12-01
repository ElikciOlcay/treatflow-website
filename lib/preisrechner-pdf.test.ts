import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import test from "node:test";
import { renderPriceSheetPdf } from "./preisrechner-pdf";

const values = { fixedCosts: 1500, income: 2500, workDaysPerWeek: 5, hoursPerDay: 8, weeksOff: 4, utilization: 50, durationMinutes: 60, materialCost: 5, vatRate: 20, currentPrice: 54 };

test("Preisblatt: gültiges, einseitiges PDF mit und ohne Studio-Namen", async () => {
  const withName = await renderPriceSheetPdf(values, { studioName: "Kosmetik Müller & Töchter 💅", date: new Date("2026-12-01T10:00:00Z") });
  assert.equal(withName.subarray(0, 5).toString(), "%PDF-");
  assert.ok(withName.length > 2000);
  assert.equal((withName.toString("latin1").match(/\/Type \/Page\b/g) || []).length, 1);
  const plain = await renderPriceSheetPdf({}, {});
  assert.equal(plain.subarray(0, 5).toString(), "%PDF-");
  if (process.env.PDF_OUT) writeFileSync(process.env.PDF_OUT, withName);
});
