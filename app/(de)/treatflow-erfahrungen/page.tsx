import Link from 'next/link';
import { ArrowRight, Check, Minus, Quote } from 'lucide-react';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import Breadcrumbs from '@/app/components/Breadcrumbs';
import AiAnswerCapsule from '@/app/components/AiAnswerCapsule';
import CTASection from '@/app/components/CTASection';
import {
    CompareTable,
    FaqList,
    HUB_LABEL,
    HUB_PATH,
    StandLine,
    TreatflowCostTable,
} from '@/app/components/comparison/ComparisonPage';
import { TREATFLOW_LIMITS, TREATFLOW_STRENGTHS } from '@/app/site/content/comparisons/treatflow-facts';
import { meetTheStudioEpisodes } from '@/app/site/content/meet-the-studio';
import { JsonLd, PageSchemas } from '@/app/site/schema';
import { generateArticleSchema } from '@/lib/schema';
import { TREATFLOW_PRICING as P, formatEur } from '@/lib/treatflow-pricing';

const PATH = '/treatflow-erfahrungen';
const URL = `https://www.treatflow.io${PATH}`;
const DATES = { published: '2026-12-14', modified: '2026-12-14' };
const TITLE = 'Treatflow Erfahrungen & Preise 2026: ehrlich erklärt';
const DESCRIPTION = `Treatflow Erfahrungen und Preise: Was Studios über Treatflow sagen, was es kostet (ab ${P.basic.monthly} €/Monat), was es kann und wo die Grenzen liegen. Fakten statt Werbung, vom Gründer.`;

export const metadata = {
    title: TITLE,
    description: DESCRIPTION,
    keywords: ['Treatflow Erfahrungen', 'Treatflow Bewertungen', 'Treatflow Preise', 'Treatflow Kosten', 'Treatflow Test'],
    alternates: { canonical: URL },
    openGraph: { type: 'article', locale: 'de_DE', title: TITLE, description: DESCRIPTION, url: URL },
};

const breadcrumbs = [{ label: HUB_LABEL, href: HUB_PATH }, { label: 'Treatflow Erfahrungen' }];

const faq = [
    {
        question: 'Wie sind die Erfahrungen mit Treatflow?',
        answer: 'Treatflow gibt es seit 2024, deshalb gibt es noch wenige öffentliche Bewertungen. In der Interview-Reihe „Meet the Studio“ erzählen Inhaberinnen von Kosmetikstudios und ästhetischen Praxen, wie sie Treatflow nutzen – etwa für Aufklärung und Anamnese von zu Hause, Rechnungen über Lexware und weniger Papierkram.',
    },
    {
        question: 'Was kostet Treatflow?',
        answer: `Basic ${formatEur(P.basic.monthly)} pro Monat (jährlich ${formatEur(P.basic.yearlyPerMonth)}), Booking ${formatEur(P.booking.monthly)} pro Monat (jährlich ${formatEur(P.booking.yearlyPerMonth)}), Kasse als Add-on zu Booking ${formatEur(P.pos.monthly)} pro Monat plus ${formatEur(P.pos.setup)} einmalige Einrichtung, WhatsApp ${formatEur(P.whatsappPerMessage)} pro Nachricht, alles ${P.vatNote}. Keine Provision pro Buchung.`,
    },
    {
        question: 'Kann ich Treatflow kostenlos testen?',
        answer: `Ja, ${P.trialDays} Tage kostenlos und ohne Kreditkarte. Danach entscheidest du, ob du weitermachst; monatlich kündbar.`,
    },
    {
        question: 'Was kann Treatflow nicht?',
        answer: 'Treatflow hat kein Multi-Standort-Modul (ein zweiter Standort bekommt einen eigenen Account), keine SMS-Erinnerungen, keinen Marktplatz für Neukunden und keine automatische Provisionsabrechnung für Mitarbeiter. Pakete und Kuren als eigenes Modul sind in Entwicklung.',
    },
    {
        question: 'Wer steckt hinter Treatflow?',
        answer: 'Treatflow wird in Salzburg (Österreich) entwickelt. Gründer Olcay Elikci ist für Studios direkter Ansprechpartner bei Einrichtung und Support.',
    },
    {
        question: 'Hat Treatflow eine Stripe-Anbindung und Formulare je Behandlung?',
        answer: 'Ja. Treatflow Pay läuft über Stripe (Online-Anzahlungen bei der Buchung). Formulare werden Leistungen zugeordnet und nach der Buchung automatisch verschickt.',
    },
];

export default function TreatflowErfahrungenPage() {
    return (
        <div className="min-h-screen bg-white">
            <Navigation />
            <PageSchemas
                market="de"
                path={PATH}
                name={TITLE}
                description={DESCRIPTION}
                breadcrumbs={breadcrumbs}
                dateModified={DATES.modified}
                datePublished={DATES.published}
                faq={faq}
            />
            <JsonLd
                data={generateArticleSchema({
                    headline: TITLE,
                    description: DESCRIPTION,
                    url: URL,
                    datePublished: DATES.published,
                    dateModified: DATES.modified,
                    inLanguage: 'de-DE',
                })}
            />
            <Breadcrumbs items={breadcrumbs} />

            <section className="pb-10 bg-white bg-[radial-gradient(50rem_30rem_at_85%_20%,rgba(139,92,246,0.10),transparent_65%)]">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-6">
                    <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-gray-950 mb-6 leading-tight">
                        Treatflow Erfahrungen{' '}
                        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">und Preise</span>
                    </h1>
                    <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Was Treatflow kann, was es kostet, was Studios darüber sagen – und wo die Grenzen liegen.
                    </p>
                    <StandLine modified={DATES.modified} className="mt-6" />
                </div>
            </section>

            <section className="pb-12 bg-white">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                    <AiAnswerCapsule
                        question="Wie gut ist Treatflow und was kostet es?"
                        answer={`Treatflow ist eine All-in-One-Software für Kosmetik-, Laser-, PMU- und Ästhetikstudios in DACH, die es seit 2024 gibt. Termine, Formulare mit digitaler Unterschrift, Behandlungsdoku inkl. NiSV und eine Kasse für DE und AT hängen am selben Termin. Basic kostet ${formatEur(P.basic.monthly)}, Booking ${formatEur(P.booking.monthly)} pro Monat (${P.vatNote}), ${P.trialDays} Tage Test ohne Kreditkarte. Öffentliche Bewertungen gibt es noch wenige; Kundinnen erzählen in „Meet the Studio“ von ihren Erfahrungen.`}
                    />
                </div>
            </section>

            {/* Kundenstimmen (nur bereits veröffentlichte Interviews) */}
            <section className="py-14 bg-gray-50">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-950 mb-3">Was Studios über Treatflow sagen</h2>
                    <p className="text-gray-600 mb-8 leading-relaxed">
                        Aus unserer Interview-Reihe „Meet the Studio“. Noch gibt es wenige öffentliche Bewertungen – das wollen wir nicht verstecken.
                    </p>
                    <div className="grid md:grid-cols-3 gap-6">
                        {meetTheStudioEpisodes.map((ep) => (
                            <figure key={ep.episode} className="rounded-2xl bg-white ring-1 ring-gray-200 p-6 flex flex-col">
                                <Quote className="h-6 w-6 text-indigo-300 mb-3" aria-hidden />
                                <blockquote className="text-gray-900 font-medium leading-relaxed mb-4">{ep.title}</blockquote>
                                <figcaption className="mt-auto text-sm text-gray-500">{ep.person}</figcaption>
                            </figure>
                        ))}
                    </div>
                    <Link href="/meet-the-studio" className="mt-6 inline-flex items-center font-semibold text-indigo-700 hover:text-indigo-800">
                        Alle Interviews ansehen <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                </div>
            </section>

            <section className="py-14 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-950 mb-8">Treatflow auf einen Blick</h2>
                    <CompareTable competitors={[]} caption="Treatflow auf einen Blick" />
                </div>
            </section>

            <section id="preise" className="py-14 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-950 mb-3">Treatflow Preise im ersten Jahr</h2>
                    <p className="text-gray-600 mb-8 leading-relaxed">Basic und Booking sind bei jährlicher Zahlung 10 % günstiger, die Kasse hat keinen Jahresrabatt.</p>
                    <TreatflowCostTable />
                    <Link href="/preise" className="mt-6 inline-flex items-center font-semibold text-indigo-700 hover:text-indigo-800">
                        Alle Preise und Pläne <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                </div>
            </section>

            <section className="py-14 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
                    <div className="rounded-2xl ring-1 ring-gray-200 p-6">
                        <h2 className="text-lg font-bold text-gray-950 mb-4">Was Treatflow gut kann</h2>
                        <ul className="space-y-2 text-sm">
                            {TREATFLOW_STRENGTHS.map((s) => (
                                <li key={s} className="flex gap-2 text-gray-700"><Check className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />{s}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="rounded-2xl ring-1 ring-gray-200 p-6">
                        <h2 className="text-lg font-bold text-gray-950 mb-4">Wo Treatflow (noch) Grenzen hat</h2>
                        <ul className="space-y-2 text-sm">
                            {TREATFLOW_LIMITS.map((s) => (
                                <li key={s} className="flex gap-2 text-gray-700"><Minus className="h-4 w-4 text-gray-400 flex-shrink-0 mt-0.5" />{s}</li>
                            ))}
                        </ul>
                        <Link href="/treatflow-alternative" className="mt-5 inline-flex items-center text-sm font-semibold text-indigo-700 hover:text-indigo-800">
                            Wann eine Alternative besser passt <ArrowRight className="ml-1 h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </section>

            <section id="faq" className="py-14 bg-gray-50">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-950 mb-8">Häufige Fragen</h2>
                    <FaqList items={faq} />
                </div>
            </section>

            <CTASection market="de" />
            <Footer />
        </div>
    );
}
