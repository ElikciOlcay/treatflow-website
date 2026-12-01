import assert from "node:assert/strict";
import test from "node:test";
import { calculatePrice, sanitizePriceInput, utilizationScenarios } from "./preisrechner";

const base = {
  fixedCosts: 1500,
  income: 2500,
  workDaysPerWeek: 5,
  hoursPerDay: 8,
  weeksOff: 4,
  utilization: 50,
  durationMinutes: 60,
  materialCost: 5,
  vatRate: 20,
};

const near = (actual: number, expected: number) => assert.ok(Math.abs(actual - expected) < 0.01, `${actual} ≠ ${expected}`);

test("Grundrechnung: Stunden, Stundensatz, Mindestpreis", () => {
  const r = calculatePrice(base);
  near(r.workHoursPerMonth, 160); // 5 × 8 × 48 / 12
  near(r.billableHoursPerMonth, 80);
  near(r.targetPerMonth, 4000);
  near(r.hourlyRateNet, 50);
  near(r.minPriceNet, 55);
  near(r.minPriceGross, 66);
  near(r.treatmentsPerMonth, 80);
  assert.equal(r.current, null);
});

test("Dauer und Kleinunternehmer", () => {
  const r = calculatePrice({ ...base, durationMinutes: 30, vatRate: 0 });
  near(r.minPriceNet, 30);
  near(r.minPriceGross, 30);
  near(r.treatmentsPerMonth, 160);
});

test("Vergleich mit heutigem Preis", () => {
  const low = calculatePrice({ ...base, currentPrice: 54 }).current!;
  near(low.priceNet, 45);
  near(low.diffPerTreatment, -12);
  near(low.diffPerMonth, -800); // (45 − 55) × 80
  near(low.breakEvenUtilization!, 62.5); // 4000 / 40 = 100 h von 160 h

  const high = calculatePrice({ ...base, currentPrice: 78 }).current!;
  near(high.diffPerTreatment, 12);
  assert.ok(high.breakEvenUtilization! < 50);

  // Preis deckt nicht einmal das Material
  assert.equal(calculatePrice({ ...base, currentPrice: 6 }).current!.breakEvenUtilization, null);
  // leer oder 0 = kein Vergleich
  assert.equal(calculatePrice({ ...base, currentPrice: "" }).current, null);
  assert.equal(calculatePrice({ ...base, currentPrice: 0 }).current, null);
});

test("Eingaben werden begrenzt, nie Division durch null", () => {
  const r = calculatePrice({ fixedCosts: "abc", income: -5, utilization: 0, durationMinutes: 0, hoursPerDay: 0, workDaysPerWeek: 99 });
  assert.ok(Number.isFinite(r.minPriceGross));
  assert.ok(Number.isFinite(r.hourlyRateNet));
  const s = sanitizePriceInput({ fixedCosts: "1.200,5".replace(".", ""), utilization: 250, weeksOff: 60 });
  assert.equal(s.fixedCosts, 1200.5);
  assert.equal(s.utilization, 100);
  assert.equal(s.weeksOff, 40);
});

test("Szenarien: höhere Auslastung senkt den Mindestpreis", () => {
  const rows = utilizationScenarios(base);
  assert.deepEqual(rows.map((row) => row.utilization), [50, 65, 80]);
  assert.ok(rows[0].minPriceGross > rows[1].minPriceGross && rows[1].minPriceGross > rows[2].minPriceGross);
  near(rows[0].minPriceGross, 66);
});

test("Leere Felder nehmen den Standardwert statt 0", () => {
  const s = sanitizePriceInput({ hoursPerDay: "", workDaysPerWeek: undefined, utilization: " ", fixedCosts: "" });
  assert.equal(s.hoursPerDay, 7);
  assert.equal(s.workDaysPerWeek, 5);
  assert.equal(s.utilization, 65);
  assert.equal(s.fixedCosts, 0);
  // Nur ein Teil der Werte übergeben: Ergebnis bleibt plausibel
  assert.ok(calculatePrice({ fixedCosts: 1800, income: 3000 }).minPriceGross < 200);
});
