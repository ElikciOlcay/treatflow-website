import Link from 'next/link';
import { ArrowRight, CheckCircle, MapPin, ShieldCheck, Receipt, CalendarCheck, Gift } from 'lucide-react';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import Breadcrumbs, { generateBreadcrumbSchema } from '@/app/components/Breadcrumbs';
import AiAnswerCapsule from '@/app/components/AiAnswerCapsule';
import SocialProofBar from '@/app/components/SocialProofBar';
import HubSpotMeetingEmbed from '@/app/components/HubSpotMeetingEmbed';
import KassenpflichtCheck from '@/app/components/kasse/KassenpflichtCheck';
import { DEMO_BOOKING_URL } from '@/app/i18n/market-access';

const TRIAL_URL = 'https://app.treatflow.io/auth/register?lang=de';

export type Faq = { question: string; answer: string };

export type KasseBranchenConfig = {
    /** Pfad ohne Domain, z. B. /registrierkasse-nagelstudio */
    path: string;
    /** Kennung für Auswertung */
    source: string;
    breadcrumb: string;
    badge: string;
    h1Start: string;
    h1Highlight: string;
    intro: string;
    capsuleQuestion: string;
    capsuleAnswer: string;
    /** im Satz: „dein Nagelstudio“ */
    studioSatz: string;
    alltagTitle: string;
    alltagIntro: string;
    alltag: { title: string; text: string }[];
    branchenHinweis?: { title: string; text: string };
    faqs: Faq[];
    softwareLink: { href: string; label: string };
    schemaName: string;
    schemaDescription: string;
};

const LAENDER = [
    ['Wann Pflicht?', 'Ab 15.000 € Jahresumsatz und über 7.500 € Barumsatz je Betrieb', 'Keine Umsatzgrenze: Wer elektronisch kassiert, braucht eine TSE'],
    ['Schutz', 'RKSV-Sicherheitseinrichtung mit Signatur und QR-Code', 'Zertifizierte TSE nach KassenSichV'],
    ['Anmeldung', 'Registrierung über FinanzOnline, Startbeleg', 'Mitteilung der Kasse an das Finanzamt'],
    ['Beleg', 'Belegerteilungspflicht ab dem ersten Barumsatz', 'Belegausgabepflicht für jeden Verkauf'],
    ['Export', 'DEP7 (Datenerfassungsprotokoll)', 'DSFinV-K für die Kassennachschau'],
    ['In Treatflow', 'RKSV über Fiskaly, FinanzOnline-Registrierung bei der Einrichtung, Start-/Monats-/Jahresbeleg automatisch', 'TSE über Fiskaly, ELSTER-Kassenmeldung bei der Einrichtung'],
];

const FUNKTIONEN = [
    { icon: CalendarCheck, t: 'Kassieren aus dem Termin', d: 'Leistung und Preis kommen aus dem Kalender. Nichts doppelt eintippen.' },
    { icon: Receipt, t: 'Beleg wie vorgeschrieben', d: 'Mit QR-Code bzw. TSE-Daten, als PDF, per E-Mail oder Bondrucker.' },
    { icon: Gift, t: 'Gutscheine und Produkte', d: 'Gutscheine verkaufen und einlösen, Pflegeprodukte auf denselben Beleg.' },
    { icon: ShieldCheck, t: 'Tagesabschluss und Export', d: 'Tagesabschluss auf Knopfdruck, Export für die Steuerberatung.' },
];

export function buildFaqSchema(faqs: Faq[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
    };
}

export default function KasseBranchenPage({ config }: { config: KasseBranchenConfig }) {
    const url = `https://www.treatflow.io${config.path}`;
    const crumbs = [
        { label: 'Funktionen', href: '/funktionen' },
        { label: 'Kassensystem', href: '/kassensystem-kosmetikstudio' },
        { label: config.breadcrumb },
    ];
    const productSchema = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: config.schemaName,
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: 'Point of Sale / Registrierkasse',
        operatingSystem: 'Web',
        url,
        description: config.schemaDescription,
        brand: { '@type': 'Brand', name: 'Treatflow' },
        offers: {
            '@type': 'Offer',
            name: 'Kasse Add-on',
            price: '39',
            priceCurrency: 'EUR',
            availability: 'https://schema.org/InStock',
            description: 'Add-on zum Booking-Plan, 39 €/Monat zzgl. USt. und einmalig 149 € Einrichtung.',
        },
    };

    return (
        <div className="min-h-screen bg-white">
            <Navigation />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema(crumbs)) }}
            />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(config.faqs)) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />

            {/* Hero */}
            <section className="pb-16 bg-white bg-[radial-gradient(50rem_30rem_at_85%_20%,rgba(139,92,246,0.10),transparent_65%)]">
                <Breadcrumbs items={crumbs} />
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium mb-6 bg-white text-gray-700 ring-1 ring-gray-200">
                        {config.badge}
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6 leading-tight break-words hyphens-auto" lang="de">
                        {config.h1Start}{' '}
                        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            {config.h1Highlight}
                        </span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">{config.intro}</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
                        <a
                            href={DEMO_BOOKING_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-gray-950 text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center"
                        >
                            Kostenlose Demo buchen
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </a>
                        <a
                            href={TRIAL_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full font-semibold hover:border-indigo-600 hover:text-indigo-600 transition-colors"
                        >
                            14 Tage kostenlos testen
                        </a>
                    </div>
                    <AiAnswerCapsule question={config.capsuleQuestion} answer={config.capsuleAnswer} />
                </div>
            </section>

            {/* Check */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <KassenpflichtCheck studio={config.studioSatz} source={config.source} />
                </div>
            </section>

            {/* Alltag */}
            <section className="py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 max-w-3xl mx-auto">
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{config.alltagTitle}</h2>
                        <p className="text-lg text-gray-600">{config.alltagIntro}</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        {config.alltag.map((item) => (
                            <div key={item.title} className="rounded-2xl border border-gray-200 p-6 bg-white">
                                <div className="flex gap-3">
                                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h3>
                                        <p className="text-gray-600 leading-relaxed">{item.text}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    {config.branchenHinweis && (
                        <div className="mt-8 rounded-2xl bg-amber-50 border border-amber-200 p-6">
                            <h3 className="font-bold text-amber-900 mb-1">{config.branchenHinweis.title}</h3>
                            <p className="text-amber-900 leading-relaxed">{config.branchenHinweis.text}</p>
                        </div>
                    )}
                </div>
            </section>

            {/* AT vs DE */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Österreich und Deutschland im Vergleich</h2>
                        <p className="text-lg text-gray-600">Treatflow kann beides. Du wählst bei der Einrichtung dein Land.</p>
                    </div>
                    <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">
                        <table className="w-full min-w-[620px] text-left">
                            <thead>
                                <tr className="bg-gray-50">
                                    <th className="p-4 font-semibold text-gray-900"></th>
                                    <th className="p-4 font-semibold text-gray-900">🇦🇹 Österreich (RKSV)</th>
                                    <th className="p-4 font-semibold text-gray-900">🇩🇪 Deutschland (TSE)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {LAENDER.map(([label, at, de]) => (
                                    <tr key={label}>
                                        <td className="p-4 font-medium text-gray-900">{label}</td>
                                        <td className="p-4 text-gray-600">{at}</td>
                                        <td className="p-4 text-gray-600">{de}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="text-xs text-gray-500 text-center mt-4">
                        Überblick nach den Angaben von USP, WKO und BMF. Keine Steuerberatung.
                    </p>
                </div>
            </section>

            {/* Funktionen */}
            <section className="py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-12 text-center">Was die Treatflow-Kasse kann</h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {FUNKTIONEN.map((f) => (
                            <div key={f.t} className="text-center">
                                <div className="w-14 h-14 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-5">
                                    <f.icon className="h-7 w-7 text-white" />
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">{f.t}</h3>
                                <p className="text-gray-600 text-sm">{f.d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Preis + Salzburg */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
                    <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-8 text-white">
                        <h2 className="text-2xl font-bold mb-3">Kasse als Zusatz zum Booking-Plan</h2>
                        <div className="text-4xl font-bold mb-1">
                            39 €<span className="text-lg text-indigo-200">/Monat</span>
                        </div>
                        <p className="text-indigo-200 text-sm">zzgl. USt. · einmalig 149 € Einrichtung</p>
                        <p className="text-indigo-200 text-sm mb-6">Keine Gebühr pro Verkauf · 7 Tage Testmodus ohne Einrichtungsgebühr</p>
                        <Link href="/preise" className="inline-flex items-center bg-white text-gray-950 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                            Alle Preise
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </div>
                    <div className="rounded-2xl border border-gray-200 bg-white p-8">
                        <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
                            <MapPin className="h-6 w-6 text-indigo-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-3">Persönlich eingerichtet, aus Salzburg</h2>
                        <p className="text-gray-600 leading-relaxed">
                            Treatflow wird in Salzburg entwickelt. Bei der Einrichtung der Kasse begleiten wir dich
                            persönlich, und du hast mit Olcay einen direkten Ansprechpartner. Termine, Kundenkartei,
                            Formulare und Kasse laufen in einem System.
                        </p>
                    </div>
                </div>
            </section>

            {/* Demo */}
            <section id="demo" className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-gray-900 mb-3">Lass dir die Kasse in 20 Minuten zeigen</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Online, unverbindlich. Wir gehen deinen Ablauf durch: Termin, Kassieren, Beleg, Tagesabschluss.
                        </p>
                    </div>
                    <HubSpotMeetingEmbed landingPage={config.source} />
                </div>
            </section>

            <SocialProofBar />

            {/* FAQ */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-10 text-center">Häufige Fragen</h2>
                    <div className="space-y-4">
                        {config.faqs.map((faq) => (
                            <div key={faq.question} className="border border-gray-200 rounded-xl p-6 bg-white">
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">{faq.question}</h3>
                                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Weiterführend */}
            <section className="py-16 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Weiterführende Seiten</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {[
                            { href: '/blog/registrierkasse-kosmetikstudio-oesterreich', t: 'Ratgeber: Registrierkassenpflicht', d: 'RKSV, Barumsatz und Belegpflicht erklärt' },
                            { href: '/registrierkasse-kosmetikstudio-oesterreich', t: 'Registrierkasse Österreich', d: 'RKSV, FinanzOnline und DEP7' },
                            { href: '/kassensystem-kosmetikstudio-deutschland', t: 'Kassensystem Deutschland', d: 'TSE, KassenSichV und Meldung' },
                            { href: config.softwareLink.href, t: config.softwareLink.label, d: 'Termine, Kundenkartei und Formulare' },
                        ].map((l) => (
                            <Link key={l.href} href={l.href} className="group flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200 hover:border-indigo-200 hover:shadow-md transition-all">
                                <div>
                                    <span className="font-semibold text-gray-900 group-hover:text-indigo-600 block">{l.t}</span>
                                    <span className="text-sm text-gray-500">{l.d}</span>
                                </div>
                                <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-indigo-600 flex-shrink-0" />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
