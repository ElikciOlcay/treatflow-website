import { ShieldCheck, ArrowRight, MapPin } from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import Breadcrumbs from '@/app/components/Breadcrumbs';
import CTASection from '@/app/components/CTASection';
import {
    ComparisonBlock,
    FaqList,
    SourcesList,
    SwitchBlock,
    TreatflowCostTable,
} from '@/app/components/comparison/ComparisonPage';
import { JsonLd, PageSchemas } from '@/app/site/schema';
import { generateArticleSchema } from '@/lib/schema';
import { TREATFLOW_PRICING as P, formatEur } from '@/lib/treatflow-pricing';
import type { CompetitorId } from '@/data/competitors';

const PATH = '/registrierkasse-kosmetikstudio-oesterreich';
const URL = `https://www.treatflow.io${PATH}`;
const DATES = { published: '2026-04-01', modified: '2026-12-14' };
const TITLE = 'Registrierkasse Kosmetikstudio Österreich: RKSV-Kasse mit Terminbuchung';
const DESCRIPTION = `Terminbuchung, Kundenkartei und RKSV-Registrierkasse in einem System: fiskaly, DEP7-Export, FinanzOnline, Monats- und Jahresbeleg. Vergleich mit ready2order, Salonkee, ETRON, Pocketbill, offisy. Ab ${P.pos.monthly} €/Monat.`;
const COMPETITORS: CompetitorId[] = ['ready2order', 'salonkee', 'etron', 'pocketbill', 'offisy'];

export const metadata = {
    title: TITLE,
    description: DESCRIPTION,
    keywords: [
        'Registrierkasse Kosmetikstudio Österreich', 'RKSV Kasse Österreich', 'Termin- und Kassensoftware Österreich',
        'Registrierkassenpflicht Kosmetik', 'Kassensystem Kosmetikstudio Österreich', 'Kassa Kosmetikstudio',
        'FinanzOnline Kasse', 'DEP7 Export', 'ready2order Alternative Kosmetik', 'Software aus Salzburg',
    ],
    alternates: { canonical: URL },
    openGraph: {
        type: 'article',
        locale: 'de_AT',
        siteName: 'Treatflow',
        title: TITLE,
        description: DESCRIPTION,
        url: URL,
    },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const breadcrumbs = [
    { label: 'Funktionen', href: '/funktionen' },
    { label: 'Kassensystem', href: '/kassensystem-kosmetikstudio' },
    { label: 'Österreich' },
];

const faqData = [
    {
        question: 'Gibt es eine Software mit Terminbuchung und RKSV-Registrierkasse in einem?',
        answer: 'Ja. In Treatflow hängen Terminbuchung, Kundenkartei, Behandlungsdokumentation und die RKSV-Registrierkasse in einem System zusammen: Du kassierst direkt aus dem Termin, der Beleg landet in der Kundenkartei. Reine Kassensysteme wie ready2order beschreiben keine eigene Online-Terminbuchung, ETRON bindet die Terminbuchung über den Partner cituro an.',
    },
    {
        question: 'Brauche ich als Kosmetikstudio in Österreich eine Registrierkasse?',
        answer: 'Die Registrierkassenpflicht greift ab 15.000 € Jahresumsatz, wenn davon mehr als 7.500 € bar (inkl. Karte) eingenommen werden. Dann brauchst du eine Registrierkasse mit Sicherheitseinrichtung nach RKSV. Die Details klärst du am besten mit deiner Steuerberatung.',
    },
    {
        question: 'Ist Treatflow RKSV-konform?',
        answer: 'Ja. Jeder Barumsatz wird über eine fiskaly-Sicherheitseinrichtung signiert. Treatflow erstellt Start-, Monats-, Jahres- und Schlussbeleg, versieht jeden Beleg mit dem maschinenlesbaren QR-Code und erzeugt den DEP7-Export. Belege sind zusätzlich per Hash-Kette manipulationssicher.',
    },
    {
        question: 'Wie läuft die Anmeldung bei FinanzOnline?',
        answer: 'Kasse und Signaturerstellungseinheit werden mit deinen FinanzOnline-Webservice-Zugangsdaten automatisch registriert. Bei der Einrichtung helfen wir dir persönlich.',
    },
    {
        question: 'Was ist der DEP7-Export?',
        answer: 'Das Datenerfassungsprotokoll (DEP7) enthält alle signierten Barumsätze im Format der RKSV. Treatflow erzeugt den Export auf Knopfdruck und erinnert dich quartalsweise daran – für Finanzamt und Steuerberatung.',
    },
    {
        question: 'Was kostet die Registrierkasse von Treatflow?',
        answer: `Die Kasse ist ein Add-on zum Booking-Plan: ${formatEur(P.pos.monthly)} pro Monat plus einmalig ${formatEur(P.pos.setup)} Einrichtung (RKSV-Provisionierung), ${P.vatNote}. Booking selbst kostet ${formatEur(P.booking.monthly)} pro Monat (jährlich ${formatEur(P.booking.yearlyPerMonth)}). Es gibt keine Transaktionsgebühren und keine Provision pro Verkauf.`,
    },
    {
        question: 'Ist Treatflow günstiger als ready2order oder Pocketbill?',
        answer: 'Als reine Kasse sind ready2order (ab 35,90 € pro Kassengerät + Signaturzertifikat) und Pocketbill (ab 9 €) laut deren Preisseiten günstiger. Treatflow ist keine reine Kasse: Der Preis enthält Terminkalender, Online-Buchung, Erinnerungen, Kundenkartei, Formulare und Behandlungsdoku. Wer das sonst mit einer zweiten Software löst, sollte beide Abos zusammenrechnen.',
    },
    {
        question: 'Brauche ich zusätzliche Hardware?',
        answer: 'Nein. Treatflow läuft im Browser auf Tablet, Laptop oder Smartphone. Belege gibt es als PDF, per E-Mail oder per QR-Code. Kartenzahlung ist über SumUp und Stripe Terminal angebunden, ein Bondrucker lässt sich ergänzen.',
    },
    {
        question: 'Ist Treatflow eine österreichische Software?',
        answer: 'Ja. Treatflow wird in Salzburg entwickelt und betreut, die Software gibt es seit 2024. Einrichtung und Support laufen persönlich auf Deutsch, Daten liegen auf EU-Servern in Frankfurt.',
    },
];

export default function RegistrierkasseOesterreichPage() {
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
                faq={faqData}
            />
            <JsonLd
                data={generateArticleSchema({
                    headline: TITLE,
                    description: DESCRIPTION,
                    url: URL,
                    datePublished: DATES.published,
                    dateModified: DATES.modified,
                    inLanguage: 'de-AT',
                })}
            />

            {/* Hero */}
            <section className="pb-8 bg-white bg-[radial-gradient(50rem_30rem_at_85%_20%,rgba(139,92,246,0.10),transparent_65%)]">
                <Breadcrumbs items={breadcrumbs} />
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-flex items-center px-4 py-2 rounded-full text-sm mb-6 bg-white text-gray-700 ring-1 ring-gray-200 font-medium">
                        <span className="mr-2">🇦🇹</span>
                        Registrierkasse für Österreich
                    </div>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight break-words hyphens-auto" lang="de">
                        Termine, Kundenkartei und{' '}
                        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">RKSV-Registrierkasse</span>{' '}
                        in einem System
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
                        Für Kosmetik-, Laser- und Beautystudios in Österreich: kassieren direkt aus dem Termin, RKSV über fiskaly,
                        DEP7-Export und FinanzOnline-Anmeldung – entwickelt und betreut in Salzburg.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="https://app.treatflow.io/auth/register?lang=de"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-gray-950 text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-colors duration-200 flex items-center justify-center"
                        >
                            {P.trialDays} Tage kostenlos testen
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </a>
                        <a
                            href="https://meetings-eu1.hubspot.com/olcay-elikci/treatflow-beratung?uuid=1193ce3c-32b4-42ff-96c6-bb0b6752719f"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold hover:border-indigo-600 hover:text-indigo-600 transition-colors duration-200"
                        >
                            Demo buchen
                        </a>
                    </div>
                </div>
            </section>

            <ComparisonBlock
                modified={DATES.modified}
                answer={{
                    question: 'Welche Termin- und Kassensoftware mit RKSV-Kasse eignet sich für Kosmetikstudios in Österreich?',
                    text: `Treatflow verbindet Terminbuchung, Kundenkartei, Behandlungsdokumentation und eine RKSV-Registrierkasse in einem System: Belege werden über fiskaly signiert, Monats- und Jahresbeleg laufen automatisch, der DEP7-Export kommt auf Knopfdruck und die Kasse wird über FinanzOnline angemeldet. Die Kasse kostet ${formatEur(P.pos.monthly)} pro Monat als Add-on zum Booking-Plan (${formatEur(P.booking.monthly)}) plus ${formatEur(P.pos.setup)} Einrichtung. Reine Kassen wie ready2order oder Pocketbill sind günstiger, haben aber laut eigener Website keine Online-Terminbuchung mit Behandlungsdoku.`,
                }}
                keyPoints={[
                    'Terminbuchung, Kundenkartei und RKSV-Registrierkasse in einem System – kassiert wird direkt aus dem Termin',
                    'RKSV über fiskaly: Signatur, Start-, Monats-, Jahres- und Schlussbeleg, QR-Code auf jedem Beleg',
                    'DEP7-Export auf Knopfdruck, FinanzOnline-Anmeldung über deine Webservice-Zugangsdaten',
                    `Kasse ${formatEur(P.pos.monthly)}/Monat + ${formatEur(P.pos.setup)} Einrichtung (Add-on zu Booking), keine Transaktionsgebühren`,
                    'Gutscheine, Tagesabschluss, Steuerberater-Export, Rechnungs-App inklusive',
                    'Software aus Salzburg, persönlicher Support auf Deutsch',
                ]}
                tableTitle="Registrierkassen für Kosmetikstudios in Österreich im Vergleich"
                tableIntro="Treatflow neben den Anbietern, die bei der Suche nach einer Termin- und Kassensoftware in Österreich häufig genannt werden."
                competitors={COMPETITORS}
                rows={['zielgruppe', 'termine', 'doku', 'kasse', 'erinnerungen', 'preis', 'test', 'support']}
                notes={[
                    'Einordnung: ready2order, Pocketbill und ETRON sind vor allem Kassensysteme. ready2order nennt für Termine nur eine Anbindung über die Schnittstelle, ETRON bietet die Online-Terminbuchung über den Partner cituro an, Pocketbill hat einen internen Terminkalender mit SMS-Erinnerungen. offisy STUDIO bringt Online-Buchung, Kundenakte und RKSV-Kasse mit. Salonkee ist eine Salon-Software mit Marktplatz; auf der österreichischen Kassenseite von Salonkee werden TSE und Elster genannt, RKSV und FinanzOnline dagegen nicht.',
                    'Treatflow ist sinnvoll, wenn du Termine, Formulare, Behandlungsdoku und Kasse nicht in zwei Programmen pflegen willst. Wenn du nur eine Kasse brauchst und Termine ohnehin auf Papier oder in einer anderen Software führst, ist eine reine Registrierkasse die günstigere Wahl.',
                ]}
            />

            {/* RKSV-Anforderungen */}
            <section className="py-20 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 break-words hyphens-auto" lang="de">
                            Was die RKSV für dein Studio bedeutet
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Treatflow erfüllt die Registrierkassensicherheitsverordnung automatisch – ohne dass du dich um Zertifikate kümmern musst.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        {[
                            { t: 'Registrierkassenpflicht', d: 'Pflicht ab 15.000 € Jahresumsatz und über 7.500 € Barumsatz. Treatflow ist ab dem ersten Beleg RKSV-konform.' },
                            { t: 'Signatureinrichtung', d: 'Jeder Barumsatz wird über die fiskaly-Sicherheitseinrichtung signiert. Belege sind zusätzlich per Hash-Kette manipulationssicher.' },
                            { t: 'Belege automatisch', d: 'Start-, Monats-, Jahres- und Schlussbeleg laufen automatisch – mit maschinenlesbarem QR-Code.' },
                            { t: 'DEP7 & FinanzOnline', d: 'Anmeldung über FinanzOnline mit deinen Webservice-Zugangsdaten, DEP7-Export auf Knopfdruck mit quartalsweiser Erinnerung.' },
                        ].map((item) => (
                            <div key={item.t} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                                <div className="flex items-start gap-3">
                                    <ShieldCheck className="h-6 w-6 text-purple-600 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-1">{item.t}</h3>
                                        <p className="text-gray-600 text-sm leading-relaxed">{item.d}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <p className="text-xs text-gray-400 text-center mt-8 max-w-2xl mx-auto">
                        Hinweis: Dieser Überblick ersetzt keine steuerliche Beratung. Für deine individuelle Situation wende dich bitte an deine Steuerberatung.
                    </p>
                </div>
            </section>

            {/* Jahreskosten */}
            <section id="kosten" className="py-16 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-950 mb-3">Was kostet Treatflow mit Registrierkasse im Jahr?</h2>
                    <p className="text-gray-600 mb-8 leading-relaxed">
                        Die Kasse gibt es als Add-on zum Booking-Plan. So sehen die Kosten im ersten Jahr aus – inklusive einmaliger Einrichtung.
                    </p>
                    <TreatflowCostTable />
                    <p className="mt-6 text-gray-700 leading-relaxed">
                        Zum Vergleich laut den Preisseiten der Anbieter (netto): ready2order kostet 35,90 € pro Monat und Kassengerät plus Signaturzertifikat (12 €/Monat) und 99 € Aktivierung, ETRON verrechnet zusätzlich 124 € Fiskalisierung pro Kasse und Jahr, Pocketbill startet bei 9 € pro Monat plus 150 € Sicherheitszertifikat für fünf Jahre. Eine Terminbuchungs-Software kommt bei reinen Kassen meist noch dazu.
                    </p>
                    <Link href="/preise" className="mt-6 inline-flex items-center font-semibold text-indigo-700 hover:text-indigo-800">
                        Alle Preise ansehen <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                </div>
            </section>

            {/* Made in Salzburg */}
            <section className="py-16 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="rounded-2xl border border-gray-200 p-8 sm:p-10 bg-white">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                <MapPin className="h-6 w-6 text-indigo-600" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-3">Software aus Salzburg, Support aus Österreich</h2>
                                <p className="text-gray-600 leading-relaxed mb-4">
                                    Treatflow wird in Salzburg entwickelt und betreut. Du erreichst ein Team, das die österreichischen Vorgaben und den Studio-Alltag kennt – mit persönlicher Einrichtung und Support. Ideal für Studios in:
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {['Wien', 'Salzburg', 'Graz', 'Linz', 'Innsbruck', 'Klagenfurt'].map((city) => (
                                        <span key={city} className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium">{city}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Wechsel */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <SwitchBlock
                        title="Von einer anderen Kasse zu Treatflow wechseln"
                        intro="Am einfachsten wechselst du zum Monats- oder Jahresanfang. Die alte Kasse wird mit Schlussbeleg außer Betrieb genommen, Treatflow mit Startbeleg angemeldet."
                    />
                </div>
            </section>

            {/* FAQ */}
            <section id="faq" className="py-16 bg-white">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-950 mb-8">Häufige Fragen – Registrierkasse Österreich</h2>
                    <FaqList items={faqData} />
                </div>
            </section>

            {/* Weiterführend */}
            <section className="py-12 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-xl font-bold text-gray-950 mb-4">Weiterlesen</h2>
                    <ul className="flex flex-wrap gap-3">
                        {[
                            { href: '/kassensystem-kosmetikstudio', label: 'Kassensystem im Detail' },
                            { href: '/kasse-mit-kundenkartei-kosmetikstudio', label: 'Kasse mit Kundenkartei' },
                            { href: '/kosmetikstudio-software-oesterreich', label: 'Kosmetikstudio-Software Österreich' },
                            { href: '/kosmetikstudio-software-vergleich', label: 'Alle Vergleiche & Alternativen' },
                            { href: '/shore-alternative', label: 'Shore-Alternativen' },
                            { href: '/treatflow-vs-salonkee', label: 'Treatflow vs. Salonkee' },
                            { href: '/preise', label: 'Preise' },
                        ].map((r) => (
                            <li key={r.href}>
                                <Link href={r.href} className="inline-flex items-center rounded-full ring-1 ring-gray-200 bg-white px-4 py-2 text-sm text-gray-700 hover:ring-indigo-300 hover:text-indigo-700">
                                    {r.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <h2 className="text-xl font-bold text-gray-950 mt-10 mb-4">Quellen und Methodik</h2>
                    <SourcesList competitors={COMPETITORS} />
                </div>
            </section>

            <CTASection market="de" />
            <Footer />
        </div>
    );
}
