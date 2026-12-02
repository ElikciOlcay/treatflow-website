import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
    Calendar, Users, ClipboardCheck, FileText, Receipt, Gift,
    ArrowRight, MapPin, CheckCircle, Layers, Flag, Phone, CalendarClock,
} from 'lucide-react';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import GeoFAQ from '@/app/components/GeoFAQ';
import HubSpotMeetingEmbed from '@/app/components/HubSpotMeetingEmbed';
import { APP_REGISTER_URL, DEMO_BOOKING_URL } from '@/app/i18n/market-access';

const PAGE_URL = 'https://www.treatflow.io/kosmetikstudio-software-oesterreich';
const PAGE_TITLE = 'Kosmetikstudio Software Österreich – mit RKSV-Kasse';
const PAGE_DESCRIPTION =
    'Studio-Software aus Salzburg für Kosmetikstudios in Österreich: Termine, Online-Buchung, Kundenkartei, digitale Formulare und RKSV-Registrierkasse in einem System. 14 Tage gratis testen.';

/** Hinweis zum Jahreswechsel: sichtbar bis einschließlich 31.01.2027 (österreichische Zeit). */
const YEAR_CHANGE_NOTICE_UNTIL = new Date('2027-01-31T23:00:00Z');

/** Stündlich neu erzeugen, damit der Hinweis zum Jahreswechsel von selbst verschwindet. */
export const revalidate = 3600;

export const metadata: Metadata = {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    keywords: [
        'Kosmetikstudio Software Österreich',
        'Studio Software Österreich',
        'Beauty Software AT',
        'Kosmetik Software Wien',
        'Registrierkasse Kosmetikstudio Österreich',
        'Software aus Österreich Kosmetikstudio',
    ],
    alternates: {
        canonical: PAGE_URL,
    },
    openGraph: {
        type: 'website',
        locale: 'de_AT',
        siteName: 'Treatflow',
        title: `${PAGE_TITLE} | Treatflow`,
        description: PAGE_DESCRIPTION,
        url: PAGE_URL,
    },
    twitter: {
        card: 'summary_large_image',
        title: `${PAGE_TITLE} | Treatflow`,
        description: PAGE_DESCRIPTION,
    },
};

const heroPoints = [
    'RKSV-konforme Registrierkasse direkt im Termin',
    'Daten in der EU, DSGVO-konform',
    'Persönliche Einrichtung und Schulung',
];

const reasons = [
    {
        icon: Layers,
        title: 'Alles in einem System.',
        text: 'Viele Studios arbeiten mit einem Buchungstool, einer eigenen Kassen-App und Formularen auf Papier. In Treatflow buchst du den Termin, die Kundin unterschreibt am Tablet, und am Ende kassierst du direkt aus dem Termin – mit RKSV-Beleg.',
    },
    {
        icon: Flag,
        title: 'Gemacht für Österreich.',
        text: 'Registrierkassenpflicht, RKSV-Belege, DEP7-Export für die Steuerberatung: Das ist bei uns kein Zusatz für den österreichischen Markt, sondern von Anfang an mitgedacht.',
    },
    {
        icon: Phone,
        title: 'Ein Ansprechpartner statt Hotline.',
        text: 'Du schreibst oder rufst an und erreichst Olcay, den Gründer. Kein Ticket-System, keine Warteschleife.',
    },
];

const features = [
    {
        icon: Calendar,
        title: 'Terminkalender und Online-Buchung',
        text: 'Tages-, Wochen- und Monatsansicht für dich und dein Team. Deine Kundinnen buchen rund um die Uhr über deinen eigenen Buchungslink – ohne Provision pro Buchung. Erinnerungen gehen automatisch hinaus, auf Wunsch per WhatsApp.',
        href: '/terminkalender',
    },
    {
        icon: Users,
        title: 'Digitale Kundenkartei',
        text: 'Alle Kundendaten, Behandlungen, Fotos und Notizen an einem Ort. Du siehst vor jedem Termin, was zuletzt gemacht wurde und worauf du achten musst.',
        href: '/kundenverwaltung',
    },
    {
        icon: ClipboardCheck,
        title: 'Anamnese und Einwilligungen am Tablet',
        text: 'Die Kundin füllt den Bogen am Tablet oder vorab am Handy aus und unterschreibt digital. Das Formular wird automatisch in der Kundenkartei abgelegt. Deine bestehenden Papierformulare bauen wir für dich digital nach.',
        href: '/formulare-testen',
    },
    {
        icon: FileText,
        title: 'Behandlungsdokumentation',
        text: 'Jede Sitzung in wenigen Sekunden dokumentiert, mit Fotos und Geräteeinstellungen – wichtig vor allem bei Laser, Microneedling und Permanent Make-up. Auf Wunsch diktierst du einfach, und Treatflow schreibt mit.',
        href: '/behandlungsdokumentation',
    },
    {
        icon: Receipt,
        title: 'RKSV-Registrierkasse',
        text: 'Kassieren direkt aus dem Termin, mit Kartenzahlung über SumUp, Gutscheinen und Belegen mit QR-Code. Start-, Monats- und Jahresbeleg werden automatisch erstellt, der DEP7-Export ist mit einem Klick fertig.',
        href: '/registrierkasse-kosmetikstudio-oesterreich',
    },
    {
        icon: Gift,
        title: 'Gutscheine, Rechnungen und Statistiken',
        text: 'Gutscheine verkaufen und einlösen, Rechnungen schreiben und jederzeit sehen, wie dein Studio läuft.',
        href: '/gutscheine-kosmetikstudio',
    },
];

const switchSteps = [
    {
        title: 'Daten übernehmen.',
        text: 'Wir übertragen deine Kundinnen und Termine aus deinem bisherigen System.',
    },
    {
        title: 'Studio einrichten.',
        text: 'Leistungen, Preise, Öffnungszeiten, Formulare und Kasse richten wir gemeinsam mit dir ein.',
    },
    {
        title: 'Schulung.',
        text: 'In einer persönlichen Schulung zeigen wir dir und deinem Team alles, was ihr im Alltag braucht.',
    },
    {
        title: 'Start.',
        text: 'Du arbeitest ab dem ersten Tag mit einem fertig eingerichteten System.',
    },
];

const priceRows = [
    {
        name: 'Treatflow Booking',
        detail: 'Kalender, Online-Buchung, Kundenkartei, Formulare, Dokumentation',
        monthly: '59 € pro Monat',
        yearly: '636 € pro Jahr',
    },
    {
        name: 'Treatflow Kasse (RKSV), zusätzlich',
        detail: null,
        monthly: '39 € pro Monat',
        yearly: '420 € pro Jahr',
    },
];

const priceNotes = [
    'Kassen-Aktivierung (RKSV): einmalig 149 €',
    'Setup-Service mit Einrichtung und Datenübernahme: einmalig 299 €',
    'WhatsApp-Erinnerungen optional: 0,09 € pro Nachricht',
    'Keine Provision pro Buchung, keine Transaktionsgebühr von Treatflow',
];

const faqs = [
    {
        question: 'Ist die Kasse in Treatflow RKSV-konform?',
        answer: 'Ja. Die integrierte Registrierkasse erfüllt die Registrierkassensicherheitsverordnung. Start-, Monats-, Jahres- und Schlussbeleg werden automatisch erstellt, den DEP7-Export lädst du mit einem Klick herunter.',
    },
    {
        question: 'Brauche ich die Kasse, oder kann ich meine bestehende behalten?',
        answer: 'Du kannst Treatflow auch ohne Kasse nutzen und deine bisherige Registrierkasse behalten. Die Treatflow-Kasse kannst du jederzeit später dazunehmen.',
    },
    {
        question: 'Was passiert mit meinen bisherigen Kundendaten?',
        answer: 'Wir übernehmen deine Kundinnen und Termine aus deinem bisherigen System. Du musst nichts abtippen.',
    },
    {
        question: 'Wie lange dauert der Umstieg?',
        answer: 'In der Regel wenige Tage: Du schickst uns deine Unterlagen, wir richten dein Studio ein, danach folgt die Schulung.',
    },
    {
        question: 'Wo liegen meine Daten?',
        answer: 'Auf Servern in der EU, verschlüsselt und DSGVO-konform. Für die Auftragsverarbeitung bekommst du einen Vertrag nach Art. 28 DSGVO.',
    },
    {
        question: 'Gibt es eine Mindestlaufzeit?',
        answer: 'Bei monatlicher Zahlung kannst du monatlich kündigen. Bei jährlicher Zahlung sparst du gegenüber dem Monatspreis.',
    },
    {
        question: 'Kann ich Treatflow vorher ausprobieren?',
        answer: 'Ja, 14 Tage kostenlos und ohne Kreditkarte.',
    },
];

const relatedLinks = [
    { href: '/registrierkasse-kosmetikstudio-oesterreich', label: 'Registrierkasse Österreich' },
    { href: '/kassensystem-kosmetikstudio', label: 'Kassensystem' },
    { href: '/formulare-testen', label: 'Formulare testen' },
    { href: '/preise', label: 'Preise' },
    { href: '/kosmetikstudio-software-wien', label: 'Kosmetikstudio Software Wien' },
];

export default function KosmetikstudioSoftwareOesterreichPage() {
    const showYearChangeNotice = new Date() < YEAR_CHANGE_NOTICE_UNTIL;

    return (
        <div className="min-h-screen bg-white">
            <Navigation />

            {/* Kopfbereich */}
            <section className="pt-28 pb-16 bg-gradient-to-br from-emerald-50 via-white to-teal-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-flex items-center bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                        <MapPin className="h-4 w-4 mr-2" />
                        Aus Salzburg · für Studios in ganz Österreich
                    </div>
                    <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-5 leading-tight break-words hyphens-auto" lang="de">
                        Die Studio-Software aus <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Österreich</span> – Termine, Kundenkartei und RKSV-Kasse in einem System
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                        Treatflow ersetzt Terminbuch, Papierformulare und die extra Registrierkasse. Entwickelt in Salzburg, mit einem Ansprechpartner, der dein Studio kennt und selbst ans Telefon geht.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href={APP_REGISTER_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center"
                        >
                            14 Tage gratis testen
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </a>
                        <a
                            href="#demo"
                            className="border-2 border-emerald-600 text-emerald-600 px-8 py-4 rounded-xl font-semibold hover:bg-emerald-50 transition-colors"
                        >
                            Kostenlose Demo buchen
                        </a>
                    </div>
                    <ul className="mt-8 flex flex-col sm:flex-row sm:flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-700">
                        {heroPoints.map((point) => (
                            <li key={point} className="inline-flex items-center justify-center gap-2">
                                <CheckCircle className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                                {point}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Warum wechseln */}
            <section className="py-16 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-10 break-words hyphens-auto" lang="de">
                        Warum österreichische Studios zu Treatflow wechseln
                    </h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {reasons.map((reason) => (
                            <div key={reason.title} className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
                                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mb-4 shadow-sm">
                                    <reason.icon className="h-5 w-5 text-emerald-600" />
                                </div>
                                <h3 className="font-semibold text-gray-900 mb-2">{reason.title}</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">{reason.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Funktionen */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-10">
                        Das ist in Treatflow enthalten
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature) => (
                            <Link
                                key={feature.title}
                                href={feature.href}
                                className="group bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:border-emerald-200 hover:shadow-md transition-all"
                            >
                                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                                    <feature.icon className="h-5 w-5 text-emerald-600" />
                                </div>
                                <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-emerald-700 transition-colors">{feature.title}</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">{feature.text}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Wechsel */}
            <section className="py-16 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10">
                        <p className="text-sm font-semibold text-emerald-700 mb-3">Wechsel von deinem bisherigen System</p>
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 break-words hyphens-auto" lang="de">
                            Du arbeitest schon mit Shore, HelloCash oder ready2order?
                        </h2>
                        <p className="text-lg text-gray-600">
                            Der Umstieg ist einfacher, als du denkst – wir machen die Arbeit für dich:
                        </p>
                    </div>
                    <ol className="grid sm:grid-cols-2 gap-5">
                        {switchSteps.map((step, index) => (
                            <li key={step.title} className="flex gap-4 bg-gray-50 rounded-2xl p-6 border border-gray-100">
                                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white">
                                    {index + 1}
                                </span>
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-1">{step.title}</h3>
                                    <p className="text-sm text-gray-600 leading-relaxed">{step.text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                    <p className="mt-8 text-gray-600 leading-relaxed text-center">
                        <strong className="text-gray-900">Wechselbonus:</strong> Für Studios, die von einem anderen Anbieter wechseln, gibt es einen Wechselbonus auf Anfrage. Sprich uns einfach in der Demo darauf an.
                    </p>
                    {showYearChangeNotice && (
                        <div className="mt-8 flex gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-6">
                            <CalendarClock className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5" />
                            <p className="text-gray-700 leading-relaxed">
                                <strong className="text-gray-900">Mit 1. Jänner umsteigen?</strong> Der Jahreswechsel ist der einfachste Zeitpunkt für eine neue Kasse. Melde dich jetzt, dann übernehmen wir deine Daten noch im Dezember.
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* Preise */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-8">
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Preise für Österreich</h2>
                        <p className="text-gray-600">Alle Preise netto, zuzüglich USt.</p>
                    </div>
                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                        <table className="w-full text-left">
                            <thead className="hidden sm:table-header-group bg-emerald-50 text-sm text-gray-700">
                                <tr>
                                    <th scope="col" className="px-6 py-4 font-semibold">Paket</th>
                                    <th scope="col" className="px-6 py-4 font-semibold whitespace-nowrap">Monatlich</th>
                                    <th scope="col" className="px-6 py-4 font-semibold whitespace-nowrap">Jährlich</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {priceRows.map((row) => (
                                    <tr key={row.name} className="block sm:table-row px-6 py-5 sm:p-0">
                                        <th scope="row" className="block sm:table-cell sm:px-6 sm:py-5 font-normal align-top">
                                            <span className="font-semibold text-gray-900">{row.name}</span>
                                            {row.detail && (
                                                <span className="block text-sm text-gray-600 mt-1">({row.detail})</span>
                                            )}
                                        </th>
                                        <td className="block sm:table-cell sm:px-6 sm:py-5 mt-3 sm:mt-0 text-gray-900 font-semibold whitespace-nowrap align-top">
                                            <span className="sm:hidden font-normal text-sm text-gray-500 mr-2">Monatlich</span>
                                            {row.monthly}
                                        </td>
                                        <td className="block sm:table-cell sm:px-6 sm:py-5 mt-1 sm:mt-0 text-gray-900 font-semibold whitespace-nowrap align-top">
                                            <span className="sm:hidden font-normal text-sm text-gray-500 mr-2">Jährlich</span>
                                            {row.yearly}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <ul className="mt-6 space-y-2">
                        {priceNotes.map((note) => (
                            <li key={note} className="flex items-start gap-2 text-gray-700">
                                <CheckCircle className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                                {note}
                            </li>
                        ))}
                    </ul>
                    <div className="mt-8 text-center">
                        <Link
                            href="/preise"
                            className="inline-flex items-center bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-emerald-700 transition-colors"
                        >
                            Alle Preise ansehen
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Wer hinter Treatflow steht */}
            <section className="py-16 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-[260px_1fr] gap-10 items-center bg-emerald-50 rounded-3xl p-6 sm:p-10 border border-emerald-100">
                        <div className="relative mx-auto w-full max-w-[260px] aspect-square overflow-hidden rounded-3xl shadow-lg">
                            <Image
                                src="/images/support-betreuung.png"
                                alt="Olcay, Gründer von Treatflow, zeigt die Software am Tablet"
                                fill
                                sizes="260px"
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-emerald-700 mb-3">Wer hinter Treatflow steht</p>
                            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Servus, ich bin Olcay.</h2>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                Ich habe Treatflow in Salzburg entwickelt – aus dem Studioalltag heraus, weil es keine Software gab, die Termine, Dokumentation und Kasse wirklich zusammenbringt. Seit 2024 arbeiten Studios in Österreich, Deutschland und der Schweiz damit.
                            </p>
                            <p className="text-gray-700 leading-relaxed mb-6">
                                Wenn du Fragen hast, sprichst du mit mir. Ich zeige dir Treatflow in einer kurzen Online-Demo, und wenn du in Salzburg oder Umgebung bist, komme ich auch gern persönlich bei dir im Studio vorbei.
                            </p>
                            <a
                                href="#demo"
                                className="inline-flex items-center bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-emerald-700 transition-colors"
                            >
                                Demo mit Olcay buchen
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Häufige Fragen */}
            <GeoFAQ faqs={faqs} themeColor="emerald" />

            {/* Abschluss mit eingebettetem Demo-Kalender */}
            <section id="demo" className="scroll-mt-24 py-16 bg-gradient-to-r from-emerald-600 to-teal-600">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-white mb-4">Schau dir Treatflow in 20 Minuten an</h2>
                        <p className="text-emerald-50 text-lg max-w-2xl mx-auto leading-relaxed">
                            In einer kurzen Online-Demo zeige ich dir, wie Termine, Formulare und Kasse in deinem Studio zusammenspielen – unverbindlich und auf deine Behandlungen zugeschnitten.
                        </p>
                    </div>
                    <HubSpotMeetingEmbed
                        landingPage="kosmetikstudio-software-oesterreich"
                        title="Kostenlose Demo buchen"
                    />
                    <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href={DEMO_BOOKING_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white text-emerald-700 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-colors text-center"
                        >
                            Kostenlose Demo buchen
                        </a>
                        <a
                            href={APP_REGISTER_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition-colors text-center"
                        >
                            14 Tage gratis testen
                        </a>
                    </div>
                </div>
            </section>

            {/* Weiterführende Seiten */}
            <section className="py-12 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap justify-center gap-3">
                        {relatedLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="inline-flex items-center px-4 py-2 rounded-full border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:border-emerald-300 hover:text-emerald-600 transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
