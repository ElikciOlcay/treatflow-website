import Link from 'next/link';
import { ArrowRight, CalendarDays, Check, FileText, Headphones, Receipt, Shield, Users } from 'lucide-react';
import { buildHreflangAlternates } from '@/app/i18n/seo';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import Breadcrumbs from '@/app/components/Breadcrumbs';
import AiAnswerCapsule from '@/app/components/AiAnswerCapsule';
import CTASection from '@/app/components/CTASection';
import { CompareTable, FaqList, HUB_LABEL, SourcesList, StandLine } from '@/app/components/comparison/ComparisonPage';
import { JsonLd, PageSchemas } from '@/app/site/schema';
import { generateArticleSchema } from '@/lib/schema';
import { TREATFLOW_PRICING as P, formatEur } from '@/lib/treatflow-pricing';
import type { CompetitorId } from '@/data/competitors';

const PATH = '/kosmetikstudio-software-vergleich';
const URL = `https://www.treatflow.io${PATH}`;
const DATES = { published: '2024-09-01', modified: '2026-12-14' };
const TITLE = 'Kosmetikstudio Software Vergleich 2026: alle Anbieter';
const DESCRIPTION =
    'Kosmetikstudio-Software im Vergleich: Treatflow, Shore, Treatwell, Fresha, studiolution, Salonkee, Phorest, Pabau u. a. – Preise, Formulare, Doku, NiSV, Kasse DE/AT. Mit Checkliste und Quellen.';
const OVERVIEW: CompetitorId[] = ['shore', 'treatwell', 'fresha', 'studiolution', 'salonkee', 'phorest'];

export const metadata = {
    title: TITLE,
    description: DESCRIPTION,
    keywords: ['Kosmetikstudio Software Vergleich', 'Beste Kosmetikstudio Software', 'Kosmetikstudio Software Checkliste', 'Salonsoftware Vergleich', 'Termin- und Kassensoftware Vergleich'],
    alternates: { canonical: URL, ...buildHreflangAlternates('software-comparison') },
    openGraph: {
        type: 'article',
        locale: 'de_DE',
        title: TITLE,
        description: DESCRIPTION,
        url: URL,
        images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'Kosmetikstudio Software Vergleich' }],
    },
};

const breadcrumbs = [{ label: HUB_LABEL }];

const groups: { title: string; text: string; links: { href: string; label: string; note: string }[] }[] = [
    {
        title: 'Alternativen zu …',
        text: 'Du nutzt schon eine Software und suchst etwas Passenderes?',
        links: [
            { href: '/shore-alternative', label: 'Shore-Alternativen', note: 'Treatflow, studiolution, Salonkee, Phorest, Fresha' },
            { href: '/treatwell-alternative', label: 'Treatwell-Alternativen', note: 'Ohne Provision auf Neukunden' },
            { href: '/fresha-alternative', label: 'Fresha-Alternativen', note: 'Mit Kasse und Support für DACH' },
            { href: '/studiolution-alternative', label: 'studiolution-Alternativen', note: 'Wenn Doku und Formulare wichtiger werden' },
        ],
    },
    {
        title: 'Treatflow im direkten Vergleich',
        text: 'Ein Anbieter gegen Treatflow – mit Tabelle, Jahreskosten, Stärken und Grenzen beider Seiten.',
        links: [
            { href: '/treatflow-vs-shore', label: 'Treatflow vs. Shore', note: 'Termine, Kasse, Marketing' },
            { href: '/treatflow-vs-treatwell', label: 'Treatflow vs. Treatwell', note: 'Marktplatz mit Provision' },
            { href: '/treatflow-vs-fresha', label: 'Treatflow vs. Fresha', note: 'Preis pro Teammitglied' },
            { href: '/treatflow-vs-studiolution', label: 'Treatflow vs. studiolution', note: 'Günstige Salon-Software' },
            { href: '/treatflow-vs-salonkee', label: 'Treatflow vs. Salonkee', note: 'Software mit Marktplatz' },
            { href: '/treatflow-vs-phorest', label: 'Treatflow vs. Phorest', note: 'Premium-Salons und Filialen' },
            { href: '/treatflow-vs-pabau', label: 'Treatflow vs. Pabau', note: 'Klinik-Software' },
            { href: '/treatflow-vs-beautinda', label: 'Treatflow vs. Beautinda', note: 'Marktplatz mit Free-Plan' },
            { href: '/treatflow-vs-skinfly', label: 'Treatflow vs. SkinFly', note: 'NiSV- und PMU-Doku' },
            { href: '/treatflow-vs-glamorph', label: 'Treatflow vs. Glamorph', note: 'Günstige Beauty-App' },
            { href: '/treatflow-vs-timely', label: 'Treatflow vs. Timely', note: 'Internationale Salon-Software' },
        ],
    },
    {
        title: 'Nach Studio-Typ und Land',
        text: 'Vergleiche für bestimmte Behandlungen und für Österreich.',
        links: [
            { href: '/registrierkasse-kosmetikstudio-oesterreich', label: 'Termin- und Kassensoftware Österreich (RKSV)', note: 'ready2order, Salonkee, ETRON, Pocketbill, offisy' },
            { href: '/permanent-makeup-software', label: 'Software für Permanent Make-up', note: 'Shore, Fresha, SkinFly, Pigmatia' },
            { href: '/aesthetische-medizin-software', label: 'Software für ästhetische Medizin', note: 'Patientify, Clinicminds, Pabau, Clinicore' },
            { href: '/kassensystem-kosmetikstudio-deutschland', label: 'Kassensystem Deutschland (TSE)', note: 'Kasse für Kosmetikstudios in DE' },
            { href: '/kosmetikstudio-software-kostenlos', label: 'Kostenlose Kosmetikstudio-Software', note: 'Was „kostenlos“ wirklich kostet' },
        ],
    },
    {
        title: 'Über Treatflow – ehrlich',
        text: 'Für wen Treatflow passt, was es kostet und was Kundinnen sagen.',
        links: [
            { href: '/treatflow-alternative', label: 'Alternativen zu Treatflow', note: 'Wann eine andere Software besser passt' },
            { href: '/treatflow-erfahrungen', label: 'Treatflow Erfahrungen & Preise', note: 'Kundenstimmen, Kosten, Grenzen' },
            { href: '/preise', label: 'Preise', note: `Ab ${formatEur(P.basic.monthly)}/Monat, ${P.trialDays} Tage Test` },
        ],
    },
];

const criteria = [
    { icon: CalendarDays, title: 'Online-Buchung & Terminkalender', points: ['Eigener Buchungslink, 24/7 buchbar', 'Spalten für Mitarbeiter und Räume', 'Erinnerungen (WhatsApp, E-Mail oder SMS)', 'Keine Provision pro Buchung'] },
    { icon: Users, title: 'Kundenkartei', points: ['Behandlungshistorie, Notizen, Fotos', 'Import aus der bisherigen Software', 'Export jederzeit möglich'] },
    { icon: FileText, title: 'Formulare, Doku & NiSV', points: ['Anamnese, Aufklärung, Einwilligung mit digitaler Unterschrift', 'Formulare je Leistung automatisch vorab', 'Behandlungsdoku, Chargen, NiSV-Parameter'] },
    { icon: Receipt, title: 'Kasse', points: ['Deutschland: TSE (KassenSichV)', 'Österreich: RKSV, DEP7, FinanzOnline', 'Direkt aus dem Termin kassieren'] },
    { icon: Shield, title: 'Datenschutz', points: ['Server in der EU', 'AVV nach Art. 28 DSGVO', 'Rollen und Rechte für Mitarbeiter'] },
    { icon: Headphones, title: 'Support & Einrichtung', points: ['Support auf Deutsch', 'Datenübernahme und Schulung', 'Testphase ohne Kreditkarte'] },
];

const faq = [
    {
        question: 'Welche Kosmetikstudio-Software ist die beste?',
        answer: 'Das hängt vom Studio ab. Für Kosmetik-, Laser-, PMU- und Ästhetikstudios mit Doku-Pflichten passt Treatflow (Formulare, Doku, NiSV, Kasse DE/AT). Für Neukunden über einen Marktplatz passen Treatwell, Salonkee oder Fresha, für Filialbetriebe Phorest, für ein kleines Budget studiolution.',
    },
    {
        question: 'Welche Software hat Terminbuchung und RKSV-Kasse in einem?',
        answer: 'Treatflow verbindet Terminbuchung, Kundenkartei und RKSV-Registrierkasse (fiskaly, DEP7, FinanzOnline) in einem System. Laut deren Websites haben auch Shore, Phorest und offisy STUDIO Termine und RKSV-Kasse.',
    },
    {
        question: 'Welche Kosmetikstudio-Software kommt ohne Provision aus?',
        answer: 'Treatflow, Shore, studiolution und Phorest arbeiten mit Abo-Preisen ohne Provision pro Buchung. Treatwell berechnet Provision auf Marktplatz-Neukunden; Beautinda nennt 0 % auch auf dem Marktplatz.',
    },
    {
        question: 'Was kostet Kosmetikstudio-Software?',
        answer: `Laut den Preisseiten der Anbieter von 0 € (Beautinda Free) bis über 100 € im Monat, teils pro Mitarbeiter abgerechnet. Treatflow kostet ${formatEur(P.basic.monthly)} (Basic) bzw. ${formatEur(P.booking.monthly)} (Booking) pro Monat und Studio, ${P.vatNote}.`,
    },
    {
        question: 'Wie aktuell sind die Vergleiche?',
        answer: 'Jede Seite zeigt ihr Stand-Datum. Angaben zu anderen Anbietern stammen von deren offiziellen Websites und sind mit Quelle verlinkt. Hinweise auf Änderungen bitte an hello@treatflow.io.',
    },
];

export default function KosmetikstudioSoftwareVergleichPage() {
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
                data={generateArticleSchema({ headline: TITLE, description: DESCRIPTION, url: URL, datePublished: DATES.published, dateModified: DATES.modified, inLanguage: 'de-DE' })}
            />
            <Breadcrumbs items={breadcrumbs} />

            <section className="pb-10 bg-white bg-[radial-gradient(50rem_30rem_at_85%_20%,rgba(139,92,246,0.10),transparent_65%)]">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-6">
                    <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-gray-950 mb-6">
                        Kosmetikstudio-Software im{' '}
                        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Vergleich</span>
                    </h1>
                    <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Alle Vergleiche und Alternativen an einem Ort – mit Checkliste, Preisen und Quellen. Fair geschrieben, auch dort, wo andere Anbieter stärker sind.
                    </p>
                    <StandLine modified={DATES.modified} className="mt-6" />
                </div>
            </section>

            <section className="pb-12 bg-white">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <AiAnswerCapsule
                        question="Welche Software passt zu meinem Kosmetikstudio?"
                        answer="Entscheidend ist, wie dein Studio arbeitet: Brauchst du digitale Anamnese, Einwilligung und Behandlungsdoku (etwa für Laser, PMU oder Ästhetik), passt eine spezialisierte Software wie Treatflow. Willst du Neukunden über einen Marktplatz, passen Treatwell, Salonkee oder Fresha. Für viele Filialen sind Phorest oder studiolution gebaut. In Österreich solltest du zusätzlich auf eine RKSV-Kasse achten."
                    />
                </div>
            </section>

            {/* Alle Vergleiche */}
            <section id="vergleiche" className="py-14 bg-gray-50">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                    {groups.map((g) => (
                        <div key={g.title}>
                            <h2 className="text-2xl font-bold tracking-tight text-gray-950 mb-2">{g.title}</h2>
                            <p className="text-gray-600 mb-5">{g.text}</p>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {g.links.map((l) => (
                                    <Link key={l.href} href={l.href} className="group rounded-2xl bg-white ring-1 ring-gray-200 p-5 hover:ring-indigo-300 transition-colors">
                                        <span className="block font-semibold text-gray-900 group-hover:text-indigo-700">{l.label}</span>
                                        <span className="block text-sm text-gray-500 mt-1">{l.note}</span>
                                        <ArrowRight className="mt-3 h-4 w-4 text-indigo-600 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Übersicht */}
            <section className="py-14 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-950 mb-3">Die bekanntesten Anbieter auf einen Blick</h2>
                    <p className="text-gray-600 mb-8">Angaben laut den Websites der Anbieter (Quelle per Symbol), Details auf den einzelnen Vergleichsseiten.</p>
                    <CompareTable competitors={OVERVIEW} rows={['zielgruppe', 'doku', 'kasse', 'erinnerungen', 'provision', 'preis', 'test']} caption="Anbieter im Überblick" />
                </div>
            </section>

            {/* Checkliste */}
            <section className="py-14 bg-gray-50">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-950 mb-8">Checkliste: Das sollte deine Software können</h2>
                    <div className="grid md:grid-cols-2 gap-5">
                        {criteria.map((item) => (
                            <div key={item.title} className="rounded-2xl bg-white ring-1 ring-gray-200 p-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                                        <item.icon className="h-5 w-5 text-indigo-600" />
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                                </div>
                                <ul className="space-y-2">
                                    {item.points.map((point) => (
                                        <li key={point} className="flex gap-2 text-gray-600 text-sm">
                                            <Check className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="faq" className="py-14 bg-white">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-950 mb-8">Häufige Fragen</h2>
                    <FaqList items={faq} />
                </div>
            </section>

            <section className="py-12 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-xl font-bold text-gray-950 mb-4">Quellen und Methodik</h2>
                    <SourcesList competitors={OVERVIEW} />
                </div>
            </section>

            <CTASection market="de" />
            <Footer />
        </div>
    );
}
