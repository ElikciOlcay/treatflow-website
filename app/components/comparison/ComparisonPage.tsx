import Link from "next/link";
import { ArrowRight, Check, ChevronDown, Minus, ExternalLink } from "lucide-react";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import AiAnswerCapsule from "@/app/components/AiAnswerCapsule";
import CTASection from "@/app/components/CTASection";
import RichTextView from "@/app/site/RichTextView";
import { JsonLd, PageSchemas } from "@/app/site/schema";
import { generateArticleSchema } from "@/lib/schema";
import { APP_REGISTER_BY_MARKET, demoBookingUrl } from "@/app/i18n/market-access";
import { TREATFLOW_PRICING as P, formatEur, treatflowYearlyCosts } from "@/lib/treatflow-pricing";
import { COMPETITORS, NOT_STATED, type CompetitorId } from "@/data/competitors";
import {
  TABLE_ROW_KEYS,
  TABLE_ROW_LABELS,
  type ComparisonContent,
  type ComparisonFaq,
  type TableRowKey,
} from "@/app/site/content/comparisons/types";
import { TREATFLOW_TABLE } from "@/app/site/content/comparisons/treatflow-facts";
import type { RichText } from "@/app/site/content/shared";
import type { Metadata } from "next";
import { buildHreflangAlternates } from "@/app/i18n/seo";
import Navigation from "@/app/components/Navigation";
import Footer from "@/app/components/Footer";

/**
 * Gemeinsamer Aufbau aller deutschsprachigen Vergleichs- und Alternativen-Seiten:
 * Antwort zuerst → Das Wichtigste in Kürze → Schnellvergleich → (Alternativen) → Bereiche →
 * Jahreskosten → Stärken & Grenzen → Für wen passt was → Wechsel → FAQ → weitere Vergleiche →
 * Quellen → CTA. Wettbewerber-Angaben nur aus data/competitors.ts (mit Quelle + Prüfdatum).
 */

export const HUB_PATH = "/kosmetikstudio-software-vergleich";
export const HUB_LABEL = "Software-Vergleich";
const BASE_URL = "https://www.treatflow.io";
const linkClass = "text-indigo-600 hover:text-indigo-700 underline underline-offset-2";

/** "2026-12-14" → "Dezember 2026" */
export function formatStand(isoDate: string): string {
  const [y, m] = isoDate.split("-").map(Number);
  return new Intl.DateTimeFormat("de-DE", { month: "long", year: "numeric" }).format(new Date(Date.UTC(y, m - 1, 1)));
}

/** Sichtbare Zeile „Stand: Dezember 2026 · Olcay Elikci, Gründer von Treatflow“. */
export function StandLine({ modified, className = "" }: { modified: string; className?: string }) {
  return (
    <p className={`text-sm text-gray-500 ${className}`}>
      Stand: <time dateTime={modified} className="font-medium text-gray-700">{formatStand(modified)}</time>
      <span className="mx-2 text-gray-300" aria-hidden>·</span>
      <Link href="/ueber-uns" className="font-medium text-indigo-700 hover:text-indigo-800">
        Olcay Elikci
      </Link>
      , Gründer von Treatflow
    </p>
  );
}

function Rich({ text }: { text: RichText }) {
  return <RichTextView text={text} market="de" linkClassName={linkClass} />;
}

function SectionTitle({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-950">{children}</h2>
      {sub ? <p className="mt-3 text-gray-600 leading-relaxed">{sub}</p> : null}
    </div>
  );
}

/** Schnellvergleich Treatflow + Wettbewerber (Werte und Quellen aus data/competitors.ts). */
export function CompareTable({
  competitors,
  rows = [...TABLE_ROW_KEYS],
  caption,
}: {
  competitors: CompetitorId[];
  rows?: TableRowKey[];
  caption?: string;
}) {
  const cols = competitors.map((id) => COMPETITORS[id]);
  return (
    <div className="overflow-x-auto rounded-2xl ring-1 ring-gray-200 bg-white">
      <table className="w-full min-w-[640px] text-sm text-left align-top">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th scope="col" className="px-4 py-3 font-semibold text-gray-500 w-40">Kriterium</th>
            <th scope="col" className="px-4 py-3 font-semibold text-indigo-700">Treatflow</th>
            {cols.map((c) => (
              <th key={c.id} scope="col" className="px-4 py-3 font-semibold text-gray-900">{c.name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row} className={`border-b border-gray-100 ${i % 2 ? "bg-gray-50/50" : "bg-white"}`}>
              <th scope="row" className="px-4 py-3 font-medium text-gray-900 align-top">{TABLE_ROW_LABELS[row]}</th>
              <td className="px-4 py-3 text-gray-800 align-top">{TREATFLOW_TABLE[row]}</td>
              {cols.map((c) => {
                const fact = c.table[row];
                return (
                  <td key={c.id} className="px-4 py-3 text-gray-700 align-top">
                    {fact ? (
                      <>
                        {fact.value}
                        <a
                          href={fact.sourceUrl}
                          target="_blank"
                          rel="noopener nofollow"
                          className="ml-1 inline-flex items-center text-xs text-gray-400 hover:text-indigo-600"
                          title={`Quelle: ${fact.sourceUrl} (geprüft ${fact.checkedAt})`}
                        >
                          <ExternalLink className="h-3 w-3" aria-hidden />
                          <span className="sr-only">Quelle</span>
                        </a>
                      </>
                    ) : (
                      <span className="text-gray-400">{NOT_STATED}</span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Jahreskosten Treatflow (aus lib/treatflow-pricing.ts). */
export function TreatflowCostTable() {
  const rows = treatflowYearlyCosts();
  return (
    <div className="overflow-x-auto rounded-2xl ring-1 ring-gray-200 bg-white">
      <table className="w-full min-w-[520px] text-sm text-left">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th scope="col" className="px-4 py-3 font-semibold text-gray-500">Treatflow, erstes Jahr ({P.vatNote})</th>
            <th scope="col" className="px-4 py-3 font-semibold text-gray-900 text-right">Monatlich gezahlt</th>
            <th scope="col" className="px-4 py-3 font-semibold text-gray-900 text-right">Jährlich gezahlt</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-b border-gray-100">
              <th scope="row" className="px-4 py-3 font-medium text-gray-900">
                {r.label}
                {r.note ? <span className="block text-xs font-normal text-gray-500 mt-1">{r.note}</span> : null}
              </th>
              <td className="px-4 py-3 text-right text-gray-800 whitespace-nowrap">{formatEur(r.monthlyBilling)}</td>
              <td className="px-4 py-3 text-right text-gray-800 whitespace-nowrap">{formatEur(r.yearlyBilling)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="px-4 py-3 text-xs text-gray-500">
        Dazu kommen nur genutzte WhatsApp-Nachrichten ({formatEur(P.whatsappPerMessage)} pro Nachricht). Keine Provision pro Buchung, keine Einrichtungsgebühr für Basic und Booking.
      </p>
    </div>
  );
}

export function FaqList({ items }: { items: ComparisonFaq[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details key={item.question} className="group bg-white rounded-2xl ring-1 ring-gray-200 overflow-hidden">
          <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer list-none">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">{item.question}</h3>
            <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0 transition-transform group-open:rotate-180" />
          </summary>
          <p className="px-5 pb-5 text-gray-600 leading-relaxed">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

/** Quellenliste der Wettbewerber-Angaben (Objektivität, Nachprüfbarkeit). */
export function SourcesList({ competitors }: { competitors: CompetitorId[] }) {
  const unique = Array.from(new Set(competitors));
  return (
    <div className="text-sm text-gray-600 space-y-4">
      <p>
        Alle Angaben zu anderen Anbietern stammen von deren offiziellen Websites und wurden am angegebenen Datum geprüft.
        Preise und Funktionen können sich ändern – maßgeblich ist immer die Website des jeweiligen Anbieters. Wo eine
        Angabe dort nicht zu finden war, steht „{NOT_STATED}“; das heißt nicht, dass es die Funktion nicht gibt.
        Hinweise auf Fehler bitte an{" "}
        <a href="mailto:hello@treatflow.io" className={linkClass}>hello@treatflow.io</a>.
      </p>
      <ul className="space-y-2">
        {unique.map((id) => {
          const c = COMPETITORS[id];
          const urls = Array.from(
            new Set(
              [...Object.values(c.table), ...Object.values(c.facts), ...c.strengths]
                .filter((f): f is NonNullable<typeof f> => Boolean(f))
                .map((f) => f.sourceUrl)
            )
          );
          return (
            <li key={id}>
              <span className="font-medium text-gray-900">{c.name}</span> (geprüft {c.checkedAt}):{" "}
              {urls.map((u, i) => (
                <span key={u}>
                  {i > 0 ? ", " : ""}
                  <a href={u} target="_blank" rel="noopener nofollow" className="text-gray-500 hover:text-indigo-600 break-all">
                    {u.replace(/^https?:\/\//, "")}
                  </a>
                </span>
              ))}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export const SWITCH_STEPS = [
  {
    title: "Kurzes Gespräch",
    text: "Wir schauen gemeinsam, womit du heute arbeitest und was du brauchst – Termine, Formulare, Doku, Kasse.",
  },
  {
    title: "Datenübernahme",
    text: "Kundendaten übernehmen wir aus deiner bisherigen Software – z. B. aus Shore über deine Zugangsdaten – oder aus einer CSV-/Excel-Datei.",
  },
  {
    title: "Einrichtung",
    text: "Leistungen, Mitarbeiter, Räume, Formulare und Buchungsseite richten wir mit dir ein.",
  },
  {
    title: "Schulung & Start",
    text: "Eine persönliche Schulung für dich und dein Team, danach Support auf Deutsch direkt vom Gründer.",
  },
];

/** Wechsel/Umstieg. */
export function SwitchBlock({ title, intro }: { title: string; intro: string }) {
  return (
    <>
      <SectionTitle sub={intro}>{title}</SectionTitle>
      <ol className="grid sm:grid-cols-2 gap-4">
        {SWITCH_STEPS.map((step, index) => (
          <li key={step.title} className="flex gap-4 bg-white rounded-2xl p-5 ring-1 ring-gray-200">
            <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white">
              {index + 1}
            </span>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">{step.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
      {/* TODO(Wechselbonus): Formulierung „bei laufendem Vertrag beim alten Anbieter gratis bis Vertragsende“
          steht noch nirgends auf der Website – hier bewusst nur die bestehende Formulierung
          („Wechselbonus auf Anfrage“, /kosmetikstudio-software-oesterreich) verwendet. */}
      <p className="mt-6 text-gray-700 leading-relaxed">
        <strong className="text-gray-900">Wechselbonus:</strong> Für Studios, die von einem anderen Anbieter wechseln,
        gibt es einen Wechselbonus auf Anfrage. Sprich uns einfach in der Demo darauf an.
      </p>
    </>
  );
}

/**
 * Kompakter Vergleichsblock für Themenseiten (z. B. Registrierkasse Österreich, PMU, Ästhetik):
 * Stand/Autor, Antwort zuerst, Das Wichtigste in Kürze, Schnellvergleich, Zusatztext.
 */
export function ComparisonBlock({
  id = "vergleich",
  modified,
  answer,
  keyPoints,
  tableTitle,
  tableIntro,
  competitors,
  rows,
  notes = [],
}: {
  id?: string;
  modified: string;
  answer: { question: string; text: string };
  keyPoints: string[];
  tableTitle: string;
  tableIntro?: string;
  competitors: CompetitorId[];
  rows?: TableRowKey[];
  notes?: RichText[];
}) {
  return (
    <>
      <section className="py-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <StandLine modified={modified} className="text-center" />
          <AiAnswerCapsule question={answer.question} answer={answer.text} />
          <div className="rounded-2xl bg-gray-50 ring-1 ring-gray-200 p-6 sm:p-7">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Das Wichtigste in Kürze</h2>
            <ul className="space-y-2.5">
              {keyPoints.map((p) => (
                <li key={p} className="flex gap-3 text-gray-700 leading-relaxed">
                  <Check className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section id={id} className="py-14 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle sub={tableIntro}>{tableTitle}</SectionTitle>
          <CompareTable competitors={competitors} rows={rows} caption={tableTitle} />
          <p className="mt-3 text-xs text-gray-500">
            Angaben zu anderen Anbietern laut deren Website (Symbol = Quelle), Stand {formatStand(modified)}.
          </p>
          {notes.length ? (
            <div className="mt-6 max-w-3xl space-y-3 text-gray-700 leading-relaxed">
              {notes.map((n, i) => (
                <p key={i}><Rich text={n} /></p>
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}

/** Metadaten einer Vergleichs-/Alternativen-Seite (Title mit Suchbegriff vorne). */
export function comparisonMetadata(c: ComparisonContent): Metadata {
  const url = `${BASE_URL}${c.path}`;
  return {
    title: c.meta.title,
    description: c.meta.description,
    keywords: c.meta.keywords,
    alternates: { canonical: url, ...(c.seoKey ? buildHreflangAlternates(c.seoKey) : {}) },
    openGraph: {
      type: "article",
      locale: "de_DE",
      title: c.meta.title,
      description: c.meta.description,
      url,
      publishedTime: c.dates.published,
      modifiedTime: c.dates.modified,
      authors: ["Olcay Elikci"],
      images: [{ url: "/images/og-image.png", width: 1200, height: 630, alt: c.meta.title }],
    },
  };
}

/** Ganze Seite inkl. Navigation und Footer. */
export function ComparisonRoute({ content }: { content: ComparisonContent }) {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <ComparisonPage content={content} />
      <Footer />
    </div>
  );
}

/** Kompletter Seitenaufbau einer Vergleichs-/Alternativen-Seite. */
export default function ComparisonPage({ content }: { content: ComparisonContent }) {
  const c = content;
  const url = `${BASE_URL}${c.path}`;
  const isHub = c.path === HUB_PATH;
  const breadcrumbs = isHub ? [{ label: c.breadcrumb }] : [{ label: HUB_LABEL, href: HUB_PATH }, { label: c.breadcrumb }];
  const demoUrl = demoBookingUrl("de");
  const allCompetitors = [
    ...c.table.competitors,
    ...(c.alternatives?.items.map((a) => a.id).filter((id): id is CompetitorId => id !== "treatflow") ?? []),
  ];

  return (
    <>
      <PageSchemas
        market="de"
        path={c.path}
        name={c.meta.title}
        description={c.meta.description}
        breadcrumbs={breadcrumbs}
        dateModified={c.dates.modified}
        datePublished={c.dates.published}
        faq={c.faq}
      />
      <JsonLd
        data={generateArticleSchema({
          headline: c.meta.title,
          description: c.meta.description,
          url,
          datePublished: c.dates.published,
          dateModified: c.dates.modified,
          inLanguage: "de-DE",
          image: `${BASE_URL}/images/og-image.png`,
        })}
      />

      <Breadcrumbs items={breadcrumbs} />

      {/* Hero */}
      <section className="pb-12 bg-white bg-[radial-gradient(50rem_30rem_at_85%_20%,rgba(139,92,246,0.10),transparent_65%)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm mb-6 bg-white text-gray-700 ring-1 ring-gray-200 font-medium">
            {c.hero.eyebrow}
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-gray-950 mb-6 leading-tight">
            {c.hero.title}
            {c.hero.highlight ? (
              <>
                {" "}
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  {c.hero.highlight}
                </span>
              </>
            ) : null}
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed mb-8">{c.hero.intro}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={APP_REGISTER_BY_MARKET.de}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-950 text-white px-7 py-3.5 rounded-full font-semibold hover:bg-gray-800 transition-colors inline-flex items-center justify-center"
            >
              {P.trialDays} Tage kostenlos testen
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            {demoUrl ? (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white ring-1 ring-gray-300 text-gray-800 px-7 py-3.5 rounded-full font-semibold hover:ring-indigo-300 hover:text-indigo-700 transition-colors inline-flex items-center justify-center"
              >
                Demo buchen
              </a>
            ) : null}
          </div>
          <StandLine modified={c.dates.modified} className="mt-6" />
        </div>
      </section>

      {/* Antwort zuerst + Das Wichtigste in Kürze */}
      <section className="pb-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <AiAnswerCapsule question={c.answer.question} answer={c.answer.text} />
          <div className="rounded-2xl bg-gray-50 ring-1 ring-gray-200 p-6 sm:p-7">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Das Wichtigste in Kürze</h2>
            <ul className="space-y-2.5">
              {c.keyPoints.map((p) => (
                <li key={p} className="flex gap-3 text-gray-700 leading-relaxed">
                  <Check className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Schnellvergleich */}
      <section id="vergleich" className="py-14 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle sub={c.table.intro}>{c.table.title}</SectionTitle>
          <CompareTable competitors={c.table.competitors} rows={c.table.rows} caption={c.table.title} />
          <p className="mt-3 text-xs text-gray-500">
            Angaben zu anderen Anbietern laut deren Website (Symbol = Quelle), Stand {formatStand(c.dates.modified)}. Quellen am Ende der Seite.
          </p>
        </div>
      </section>

      {/* Alternativen */}
      {c.alternatives ? (
        <section id="alternativen" className="py-14 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle sub={c.alternatives.intro}>{c.alternatives.title}</SectionTitle>
            <div className="space-y-6">
              {c.alternatives.items.map((a) => (
                <article key={a.heading} className="rounded-2xl ring-1 ring-gray-200 p-6 sm:p-7">
                  <h3 className="text-xl font-bold text-gray-950 mb-1">{a.heading}</h3>
                  <p className="text-sm font-medium text-indigo-700 mb-3">Passt für: {a.forWhom}</p>
                  <p className="text-gray-700 leading-relaxed mb-4"><Rich text={a.text} /></p>
                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="font-semibold text-gray-900 mb-2">Stärken</p>
                      <ul className="space-y-1.5">
                        {a.strengths.map((s) => (
                          <li key={s} className="flex gap-2 text-gray-700"><Check className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />{s}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 mb-2">Grenzen</p>
                      <ul className="space-y-1.5">
                        {a.limits.map((s) => (
                          <li key={s} className="flex gap-2 text-gray-700"><Minus className="h-4 w-4 text-gray-400 flex-shrink-0 mt-0.5" />{s}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  {a.link ? (
                    <Link href={a.link.href} className="mt-4 inline-flex items-center text-sm font-semibold text-indigo-700 hover:text-indigo-800">
                      {a.link.label}
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Bereiche */}
      <section className="py-14 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {c.sections.map((s) => (
            <div key={s.id} id={s.id}>
              <h2 className="text-2xl font-bold tracking-tight text-gray-950 mb-4">{s.title}</h2>
              <div className="space-y-3 text-gray-700 leading-relaxed">
                {s.paragraphs.map((p, i) => (
                  <p key={i}><Rich text={p} /></p>
                ))}
              </div>
              {s.bullets ? (
                <ul className="mt-3 space-y-1.5 text-gray-700">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-2"><Check className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-1" />{b}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      {/* Jahreskosten */}
      {c.costs ? (
        <section id="kosten" className="py-14 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle sub={c.costs.intro}>{c.costs.title}</SectionTitle>
            <TreatflowCostTable />
            <div className="mt-6 space-y-3 text-gray-700 leading-relaxed">
              {c.costs.notes.map((n, i) => (
                <p key={i}><Rich text={n} /></p>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Stärken & Grenzen */}
      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle>{c.prosCons.title}</SectionTitle>
          <div className={`grid gap-6 ${c.prosCons.items.length > 1 ? "md:grid-cols-2" : ""}`}>
            {c.prosCons.items.map((item) => (
              <div key={item.name} className="rounded-2xl ring-1 ring-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-950 mb-4">{item.name}</h3>
                <p className="text-sm font-semibold text-gray-900 mb-2">Stärken</p>
                <ul className="space-y-1.5 mb-5 text-sm">
                  {item.strengths.map((s) => (
                    <li key={s} className="flex gap-2 text-gray-700"><Check className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />{s}</li>
                  ))}
                </ul>
                <p className="text-sm font-semibold text-gray-900 mb-2">Grenzen</p>
                <ul className="space-y-1.5 text-sm">
                  {item.limits.map((s) => (
                    <li key={s} className="flex gap-2 text-gray-700"><Minus className="h-4 w-4 text-gray-400 flex-shrink-0 mt-0.5" />{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Für wen passt was? */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle>{c.fit.title}</SectionTitle>
          <div className={`grid gap-6 ${c.fit.items.length > 2 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            {c.fit.items.map((f) => (
              <div key={f.name} className="rounded-2xl bg-white ring-1 ring-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-950 mb-3">{f.name}</h3>
                <ul className="space-y-2 text-sm">
                  {f.points.map((p) => (
                    <li key={p} className="flex gap-2 text-gray-700"><Check className="h-4 w-4 text-indigo-600 flex-shrink-0 mt-0.5" />{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wechsel */}
      {c.switching ? (
        <section id="wechsel" className="py-14 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <SwitchBlock title={c.switching.title} intro={c.switching.intro} />
          </div>
        </section>
      ) : null}

      {/* FAQ */}
      <section id="faq" className="py-14 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle>Häufige Fragen</SectionTitle>
          <FaqList items={c.faq} />
        </div>
      </section>

      {/* Weitere Vergleiche */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-gray-950 mb-4">Weiterlesen</h2>
          <ul className="flex flex-wrap gap-3">
            {[...(isHub ? [] : [{ href: HUB_PATH, label: "Alle Vergleiche & Alternativen" }]), ...c.related].map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="inline-flex items-center rounded-full ring-1 ring-gray-200 px-4 py-2 text-sm text-gray-700 hover:ring-indigo-300 hover:text-indigo-700">
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Quellen */}
      {allCompetitors.length > 0 ? (
        <section id="quellen" className="py-12 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold text-gray-950 mb-4">Quellen und Methodik</h2>
            <SourcesList competitors={allCompetitors} />
          </div>
        </section>
      ) : null}

      <CTASection market="de" />
    </>
  );
}
