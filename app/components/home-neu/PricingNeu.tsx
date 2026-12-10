"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check, Minus } from "lucide-react";
import type { PricingContent } from "@/app/site/content/home/types";
import type { HomeNeuPricing, PricingNeuGroup } from "@/app/site/content/home-neu/types";
import { gatedTexts, type SiteMarket } from "@/app/site/content/shared";

/**
 * Preisbereich: drei schlichte Karten, darunter die vollständige Preisliste zum Aufklappen.
 * Preise kommen aus app/site/content/home/<lang>.ts (pricing), Beschriftungen aus home-neu.
 */
export default function PricingNeu({
  labels,
  plans,
  addonHref,
  registerUrl,
  market,
  headingLevel = "h2",
  defaultOpen = false,
}: {
  labels: HomeNeuPricing;
  plans: PricingContent;
  /** Link zur Kassen-Seite; null = kein Kassen-Add-on in diesem Markt */
  addonHref: string | null;
  registerUrl: string;
  market: SiteMarket;
  /** Auf der Preisseite ist der Titel die H1 */
  headingLevel?: "h1" | "h2";
  /** Preisliste von Anfang an aufgeklappt */
  defaultOpen?: boolean;
}) {
  const [yearly, setYearly] = useState(false);
  const [open, setOpen] = useState(defaultOpen);
  const Heading = headingLevel;

  const cards = [
    {
      name: plans.basic.name,
      tag: labels.basicTag,
      price: yearly ? plans.basic.yearlyPrice : plans.basic.monthlyPrice,
      unit: yearly ? plans.perYear : plans.perMonth,
      note: yearly ? plans.basic.yearlyHint : "",
      includes: labels.basicIncludes,
      cta: plans.basic.cta,
      href: registerUrl,
      external: true,
    },
    {
      name: plans.booking.name,
      tag: labels.popular,
      highlight: true,
      price: yearly ? plans.booking.yearlyPrice : plans.booking.monthlyPrice,
      unit: yearly ? plans.perYear : plans.perMonth,
      note: yearly ? plans.booking.yearlyHint : "",
      includes: labels.bookingIncludes,
      cta: plans.booking.cta,
      href: registerUrl,
      external: true,
    },
    ...(plans.addon && addonHref && labels.addonIncludes
      ? [
          {
            name: plans.addon.name,
            tag: plans.addon.tag,
            price: yearly ? plans.addon.yearlyPrice : plans.addon.monthlyPrice,
            unit: plans.perMonth,
            note: plans.addon.note,
            includes: labels.addonIncludes,
            cta: labels.addonCta ?? plans.addon.link.label,
            href: addonHref,
            external: false,
          },
        ]
      : []),
  ];

  // Ohne feste Gruppen: Liste aus den Paketinhalten der bestehenden Preisdaten bauen
  const groups: PricingNeuGroup[] = labels.groups ?? [
    {
      title: labels.groupBoth,
      rows: gatedTexts(plans.basic.included, market).map((label) => ({ label, basic: true, booking: true })),
    },
    {
      title: labels.groupBookingOnly,
      rows: gatedTexts(plans.booking.included.slice(1), market).map((label) => ({ label, basic: false, booking: true })),
    },
  ];

  const Value = ({ value }: { value?: boolean | string }) => {
    if (value === true) return <Check className="mx-auto h-5 w-5 text-gray-950" strokeWidth={2.25} aria-label={labels.included} />;
    if (value === false || value === undefined) return <Minus className="mx-auto h-4 w-4 text-gray-300" aria-label={labels.notIncluded} />;
    return <span className="text-sm text-gray-900">{value}</span>;
  };

  return (
    <section id="pricing" className="py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-gray-500">{labels.eyebrow}</p>
          <Heading className="mt-3 text-4xl font-bold tracking-[-0.03em] text-gray-950 sm:text-5xl">{labels.title}</Heading>
          <p className="mt-5 text-lg text-gray-600">{labels.subtitle}</p>
        </div>

        <div className="mt-10 flex justify-center">
          <div className="inline-flex rounded-full bg-gray-100 p-1 text-sm font-semibold" role="group">
            {[
              { label: labels.monthly, value: false },
              { label: labels.yearly, value: true },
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

        <div className={`mx-auto mt-10 grid gap-4 ${cards.length === 3 ? "max-w-5xl md:grid-cols-3" : "max-w-3xl md:grid-cols-2"}`}>
          {cards.map((card) => (
            <div
              key={card.name}
              className={`flex flex-col rounded-3xl p-7 ${card.highlight ? "bg-gray-950 text-white" : "bg-gray-50 text-gray-950"}`}
            >
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-lg font-semibold">{card.name}</h3>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    card.highlight ? "bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white" : "bg-indigo-100 text-indigo-700"
                  }`}
                >
                  {card.tag}
                </span>
              </div>
              <div className="mt-6 text-4xl font-bold tracking-tight">{card.price}</div>
              <div className={`mt-1 min-h-[2.5rem] text-sm ${card.highlight ? "text-white/60" : "text-gray-500"}`}>
                {card.unit} · {plans.vatNote}
                {card.note && (
                  <>
                    <br />
                    {card.note}
                  </>
                )}
              </div>

              <p className="mt-6 text-sm font-semibold">{labels.includesLabel}</p>
              <ul className={`mt-3 flex-1 space-y-2.5 text-sm ${card.highlight ? "text-white/80" : "text-gray-600"}`}>
                {card.includes.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <Check className={`mt-0.5 h-4 w-4 flex-shrink-0 ${card.highlight ? "text-fuchsia-300" : "text-indigo-600"}`} strokeWidth={2.5} />
                    {item}
                  </li>
                ))}
              </ul>

              {card.external ? (
                <a
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group mt-8 inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                    card.highlight ? "bg-white text-gray-950 hover:bg-gray-100" : "bg-gray-950 text-white hover:bg-gray-800"
                  }`}
                >
                  {card.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              ) : (
                <Link
                  href={card.href}
                  className="group mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-gray-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gray-800"
                >
                  {card.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              )}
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
            {open ? labels.hideList : labels.showList}
            <ArrowDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
        </div>

        {open && (
          <div id="preisliste" className="mx-auto mt-14 max-w-5xl">
            <h3 className="mb-10 text-center text-3xl font-bold tracking-[-0.02em] text-gray-950 sm:text-4xl">{labels.compareTitle}</h3>
            <div className="space-y-8">
              {groups.map((group) => (
                <div key={group.title} className="overflow-hidden rounded-2xl ring-1 ring-gray-200">
                  <div className="grid grid-cols-[1.4fr_1fr_1fr] bg-gray-50 text-sm font-semibold text-gray-950">
                    <div className="px-4 py-4 sm:px-5">{group.title}</div>
                    <div className="border-l border-gray-200 px-2 py-4 text-center">{plans.basic.name}</div>
                    <div className="border-l border-gray-200 px-2 py-4 text-center">{plans.booking.name}</div>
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
            <p className="mt-6 text-center text-sm text-gray-500">{labels.vatAll}</p>
          </div>
        )}
      </div>
    </section>
  );
}
