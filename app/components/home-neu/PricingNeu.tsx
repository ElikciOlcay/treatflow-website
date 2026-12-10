"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight, Check, Minus } from "lucide-react";

/**
 * ENTWURF Preisbereich: drei schlichte Karten, darunter die vollständige Preisliste
 * zum Aufklappen (nach Bereichen gruppiert). Preise wie app/site/content/pricing/de.ts.
 */

type Cell = boolean | string;
type Row = { label: string; hint?: string; basic?: Cell; booking?: Cell; both?: string };
type Group = { title: string; rows: Row[] };

const plans = [
  {
    name: "Basic",
    tag: "Ohne Termine",
    monthly: "39 €",
    yearly: "35 €",
    yearlyNote: "jährlich 421 € · spare 47 €",
    unit: "pro Monat",
    includes: ["Kundenakte und Formulare", "Behandlungsdoku inkl. Sprachnotiz", "NiSV-Dokumentation", "E-Mail-Support"],
    cta: "14 Tage gratis testen",
  },
  {
    name: "Booking",
    tag: "Beliebt",
    highlight: true,
    monthly: "59 €",
    yearly: "53 €",
    yearlyNote: "jährlich 637 € · spare 71 €",
    unit: "pro Monat",
    includes: ["Alles aus Basic", "Kalender mit Mitarbeiter- und Raumspalten", "Online-Buchung ohne Provision", "WhatsApp- und E-Mail-Erinnerungen", "Priority-Support per Chat"],
    cta: "14 Tage gratis testen",
  },
  {
    name: "Kasse",
    tag: "Add-on zu Booking",
    monthly: "39 €",
    yearly: "35 €",
    yearlyNote: "einmalig 149 € Einrichtung",
    unit: "pro Monat",
    includes: ["TSE (DE) und RKSV (AT)", "Direkt aus dem Termin kassieren", "Gutscheine und Tagesabschluss", "Export für die Steuerberatung"],
    cta: "Mehr zur Kasse",
    href: "/kassensystem-kosmetikstudio",
  },
];

const groups: Group[] = [
  {
    title: "Abo",
    rows: [
      { label: "Preis", basic: "39 € pro Monat", booking: "59 € pro Monat" },
      { label: "Bei jährlicher Zahlung", basic: "35 € pro Monat", booking: "53 € pro Monat" },
      { label: "Provision pro Buchung", both: "Keine" },
      { label: "Einrichtung", both: "Kostenlos" },
      { label: "Laufzeit", both: "Monatlich kündbar" },
    ],
  },
  {
    title: "Kunden & Dokumentation",
    rows: [
      { label: "Kundenverwaltung", basic: true, booking: true },
      { label: "Formulare mit digitaler Unterschrift", basic: true, booking: true },
      { label: "Behandlungsdokumentation inkl. Sprachnotiz", basic: true, booking: true },
      { label: "Vorher-nachher-Fotos", basic: true, booking: true },
      { label: "NiSV-Dokumentation", basic: true, booking: true },
      { label: "Team-Notizen und Aufgaben", basic: true, booking: true },
      { label: "Mitarbeiter und Rollen", basic: true, booking: true },
      { label: "Shop und Produkte", basic: true, booking: true },
      { label: "Statistiken", basic: true, booking: true },
    ],
  },
  {
    title: "Termine & Online-Buchung",
    rows: [
      { label: "Terminkalender mit Mitarbeiter- und Raumspalten", basic: false, booking: true },
      { label: "Online-Buchung", hint: "Eigener Buchungslink für Website, Instagram und Google", basic: false, booking: true },
      { label: "Mehrsprachige Buchungsseite", basic: false, booking: true },
      { label: "Warteliste", basic: false, booking: true },
      { label: "Rabattcodes", basic: false, booking: true },
    ],
  },
  {
    title: "Kommunikation",
    rows: [
      { label: "Erinnerungen per WhatsApp und E-Mail", basic: false, booking: true },
      { label: "E-Mails an Kunden", basic: false, booking: true },
      { label: "Kunden-Workflows", hint: "Nachsorge und Reaktivierung automatisch", basic: false, booking: true },
      { label: "Newsletter", hint: "App für jedes Paket, 14 Tage gratis mit 250 E-Mails", both: "ab 9 € pro Monat" },
    ],
  },
  {
    title: "Kasse & Zahlungen",
    rows: [
      { label: "Kasse (TSE und RKSV)", hint: "Einmalig 149 € Einrichtung", basic: false, booking: "Add-on 39 € pro Monat" },
      { label: "Rechnungen (Deutschland und Österreich)", basic: false, booking: true },
      { label: "Online-Zahlung bei der Buchung", hint: "Treatflow Pay: Karte, Apple Pay, Google Pay", basic: false, booking: "2,69 % pro Zahlung" },
    ],
  },
  {
    title: "Integrationen & Support",
    rows: [
      { label: "Lexware, Google Kalender, Zapier, KI-Assistenten", basic: false, booking: true },
      { label: "E-Mail-Support", basic: true, booking: true },
      { label: "Priority-Support per Chat", basic: false, booking: true },
      { label: "Kostenloser Datenumzug", both: "Inklusive" },
    ],
  },
];

function Value({ value }: { value?: Cell }) {
  if (value === true) return <Check className="mx-auto h-5 w-5 text-gray-950" strokeWidth={2.25} aria-label="Enthalten" />;
  if (value === false || value === undefined) return <Minus className="mx-auto h-4 w-4 text-gray-300" aria-label="Nicht enthalten" />;
  return <span className="text-sm text-gray-900">{value}</span>;
}

export default function PricingNeu({ registerUrl }: { registerUrl: string }) {
  const [yearly, setYearly] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <section id="pricing" className="py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-gray-500">Preise</p>
          <h2 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-gray-950 sm:text-5xl">
            Faire Festpreise, die mit deinem Studio wachsen
          </h2>
          <p className="mt-5 text-lg text-gray-600">Keine Provision pro Buchung, keine Einrichtungsgebühr. 14 Tage kostenlos testen.</p>
        </div>

        <div className="mt-10 flex justify-center">
          <div className="inline-flex rounded-full bg-gray-100 p-1 text-sm font-semibold" role="group" aria-label="Zahlweise">
            {[
              { label: "Monatlich", value: false },
              { label: "Jährlich · −10 %", value: true },
            ].map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => setYearly(opt.value)}
                aria-pressed={yearly === opt.value}
                className={`rounded-full px-5 py-2 transition-colors ${
                  yearly === opt.value ? "bg-white text-gray-950 shadow-sm" : "text-gray-500 hover:text-gray-900"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-3xl p-7 ${plan.highlight ? "bg-gray-950 text-white" : "bg-gray-50 text-gray-950"}`}
            >
              <div className="flex items-center gap-3">
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    plan.highlight ? "bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white" : "bg-indigo-100 text-indigo-700"
                  }`}
                >
                  {plan.tag}
                </span>
              </div>
              <div className="mt-6 text-4xl font-bold tracking-tight">{yearly ? plan.yearly : plan.monthly}</div>
              <div className={`mt-1 text-sm ${plan.highlight ? "text-white/60" : "text-gray-500"}`}>
                {plan.unit} zzgl. MwSt.{yearly || plan.name === "Kasse" ? <><br />{plan.yearlyNote}</> : <><br />&nbsp;</>}
              </div>

              <p className={`mt-7 text-sm font-semibold ${plan.highlight ? "text-white" : "text-gray-950"}`}>Beinhaltet</p>
              <ul className={`mt-3 flex-1 space-y-2.5 text-sm ${plan.highlight ? "text-white/80" : "text-gray-600"}`}>
                {plan.includes.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <Check className={`mt-0.5 h-4 w-4 flex-shrink-0 ${plan.highlight ? "text-fuchsia-300" : "text-indigo-600"}`} strokeWidth={2.5} />
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href={plan.href ?? registerUrl}
                {...(plan.href ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                className={`group mt-8 inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                  plan.highlight ? "bg-white text-gray-950 hover:bg-gray-100" : "bg-gray-950 text-white hover:bg-gray-800"
                }`}
              >
                {plan.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="preisliste"
            className="inline-flex flex-col items-center gap-2 text-[15px] font-medium text-gray-950"
          >
            {open ? "Preisliste ausblenden" : "Vollständige Preisliste anzeigen"}
            <ArrowDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
        </div>

        {open && (
          <div id="preisliste" className="mx-auto mt-14 max-w-5xl">
            <h3 className="mb-10 text-center text-3xl font-bold tracking-[-0.02em] text-gray-950 sm:text-4xl">Pakete vergleichen</h3>
            <div className="space-y-8">
              {groups.map((group) => (
                <div key={group.title} className="overflow-hidden rounded-2xl ring-1 ring-gray-200">
                  <div className="grid grid-cols-[1.4fr_1fr_1fr] bg-gray-50 text-sm font-semibold text-gray-950">
                    <div className="px-4 py-4 sm:px-5">{group.title}</div>
                    <div className="border-l border-gray-200 px-2 py-4 text-center">Basic</div>
                    <div className="border-l border-gray-200 px-2 py-4 text-center">Booking</div>
                  </div>
                  {group.rows.map((row) => (
                    <div key={row.label} className="grid grid-cols-[1.4fr_1fr_1fr] border-t border-gray-100 text-sm">
                      <div className="px-4 py-3.5 sm:px-5">
                        <div className="text-gray-900">{row.label}</div>
                        {row.hint && <div className="mt-0.5 text-xs text-gray-500">{row.hint}</div>}
                      </div>
                      {row.both ? (
                        <div className="col-span-2 flex items-center justify-center border-l border-gray-100 px-2 py-3.5 text-center font-medium text-indigo-600">
                          {row.both}
                        </div>
                      ) : (
                        <>
                          <div className="flex items-center justify-center border-l border-gray-100 px-2 py-3.5 text-center">
                            <Value value={row.basic} />
                          </div>
                          <div className="flex items-center justify-center border-l border-gray-100 px-2 py-3.5 text-center">
                            <Value value={row.booking} />
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <p className="mt-6 text-center text-sm text-gray-500">Alle Preise zuzüglich MwSt.</p>
          </div>
        )}
      </div>
    </section>
  );
}
