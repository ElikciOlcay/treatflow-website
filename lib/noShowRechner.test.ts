import assert from "node:assert/strict";
import test from "node:test";
import { calculateNoShows, sanitizeNoShowInput } from "./noShowRechner";

const base = { appointmentsPerWeek: 40, noShowsPerWeek: 3, averagePrice: 80, weeksOff: 6, reduction: 50 };
const near = (actual: number, expected: number) => assert.ok(Math.abs(actual - expected) < 0.01, `${actual} ≠ ${expected}`);

test("Grundrechnung: Quote, Verlust, zurückgeholt", () => {
  const r = calculateNoShows(base);
  assert.equal(r.workWeeks, 46);
  near(r.rate, 7.5);
  near(r.noShowsPerYear, 138);
  near(r.lossPerWeek, 240);
  near(r.lossPerYear, 11040);
  near(r.lossPerMonth, 920);
  near(r.recoveredPerYear, 5520);
  near(r.recoveredAppointmentsPerYear, 69);
  near(r.remainingLossPerYear, 5520);
});

test("Reduktion 0 und 100 Prozent", () => {
  near(calculateNoShows({ ...base, reduction: 0 }).recoveredPerYear, 0);
  near(calculateNoShows({ ...base, reduction: 100 }).remainingLossPerYear, 0);
});

test("Eingaben werden begrenzt", () => {
  const s = sanitizeNoShowInput({ appointmentsPerWeek: 10, noShowsPerWeek: 25, averagePrice: "79,5", weeksOff: 99, reduction: 250 });
  assert.equal(s.noShowsPerWeek, 10);
  assert.equal(s.averagePrice, 79.5);
  assert.equal(s.weeksOff, 40);
  assert.equal(s.reduction, 100);
  const r = calculateNoShows({ appointmentsPerWeek: 0, noShowsPerWeek: "x", averagePrice: -5 });
  assert.ok(Number.isFinite(r.rate));
  near(r.lossPerYear, 0);
});

test("Leere Felder nehmen den Standardwert statt 0", () => {
  const s = sanitizeNoShowInput({ appointmentsPerWeek: "", weeksOff: "", reduction: "" });
  assert.equal(s.appointmentsPerWeek, 40);
  assert.equal(s.weeksOff, 6);
  assert.equal(s.reduction, 50);
});
