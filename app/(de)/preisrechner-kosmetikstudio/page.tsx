import type { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import { Calculator, CheckCircle } from 'lucide-react';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import PriceCalculator from '@/app/components/tools/PriceCalculator';

const URL = 'https://www.treatflow.io/preisrechner-kosmetikstudio';
const TITLE = 'Preisrechner für Kosmetikstudios: Behandlungspreise kalkulieren';
const DESCRIPTION =
    'Kostenloser Preisrechner für Kosmetikstudios: Fixkosten, Wunscheinkommen und Auslastung eingeben und den Mindestpreis je Behandlung sofort sehen.';

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    keywords: [
        'preisrechner kosmetikstudio',
        'preiskalkulation kosmetikstudio',
        'behandlungspreise kalkulieren',
        'stundensatz kosmetikerin berechnen',
        'preise kosmetikbehandlung berechnen',
    ],
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, locale: 'de_DE' },
};

const faqs = [
    {
        question: 'Wie berechnet der Preisrechner den Mindestpreis?',
        answer:
            'Fixkosten und gewünschtes Einkommen werden durch die Stunden geteilt, die du tatsächlich mit bezahlten Behandlungen verbringst. Daraus ergibt sich dein nötiger Stundensatz. Er wird auf die Dauer der Behandlung umgelegt, dazu kommen Material und gegebenenfalls Umsatzsteuer.',
    },
    {
        question: 'Was zählt zu den Fixkosten?',
        answer:
            'Alles, was jeden Monat anfällt, egal wie viele Termine du hast: Miete und Nebenkosten, Versicherungen, Software, Telefon und Internet, Marketing, Steuerberatung, Leasing und Rücklagen für Geräte. Jährliche Kosten teilst du durch zwölf.',
    },
    {
        question: 'Welche Auslastung ist realistisch?',
        answer:
            'Kein Studio ist zu 100 Prozent ausgebucht. Zwischen Terminen liegen Lücken, dazu kommen Reinigung, Beratung, Bestellungen und Büroarbeit. Trage den Anteil deiner Arbeitszeit ein, in dem du bezahlte Behandlungen durchführst. Wenn du unsicher bist, zähle die Behandlungsstunden der letzten vier Wochen.',
    },
    {
        question: 'Ist das Einkommen netto oder brutto gemeint?',
        answer:
            'Gemeint ist der Betrag, der dir nach Abzug der Studiokosten bleiben soll, also vor deiner eigenen Einkommensteuer und deinen Beiträgen zur Kranken- und Rentenversicherung. Plane diese Abgaben mit ein, wenn du den Betrag festlegst.',
    },
    {
        question: 'Muss ich meine Preise auf den Mindestpreis setzen?',
        answer:
            'Nein. Der Mindestpreis zeigt, ab wann sich eine Behandlung für dich rechnet. Dein tatsächlicher Preis kann darüber liegen, zum Beispiel wegen Lage, Spezialisierung oder Nachfrage. Liegt er darunter, zahlst du bei jeder Behandlung drauf oder brauchst eine höhere Auslastung.',
    },
    {
        question: 'Ersetzt der Rechner eine Steuerberatung?',
        answer:
            'Nein. Der Rechner ist eine Orientierungshilfe für die Kalkulation. Steuerliche Fragen, etwa zur Kleinunternehmerregelung, klärst du mit deiner Steuerberatung.',
    },
];

export default function Page() {
    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
    };
    const appSchema = {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Preisrechner für Kosmetikstudios',
        url: URL,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        inLanguage: 'de',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    };

    return (
        <div className="min-h-screen bg-white">
            <Script id="faq-preisrechner" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <Script id="app-preisrechner" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
            <div className="print:hidden">
                <Navigation />
            </div>

            <section className="pt-32 pb-16 bg-indigo-50 print:pt-0 print:bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mb-10 print:hidden">
                        <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium mb-6 bg-white text-gray-700 ring-1 ring-gray-200 font-medium">
                            <Calculator className="h-4 w-4 mr-2" />
                            Kostenloser Rechner
                        </div>
                        <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                            Preisrechner für Kosmetikstudios: <span className="text-indigo-600">Was muss eine Behandlung kosten?</span>
                        </h1>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            Trage Fixkosten, Wunscheinkommen und Auslastung ein. Der Rechner zeigt dir sofort den Mindestpreis
                            für eine Behandlung und den Stundensatz, den dein Studio braucht.
                        </p>
                    </div>
                    <PriceCalculator />
                </div>
            </section>

            <div className="print:hidden">
                <section className="py-16 bg-white border-b border-gray-100">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-3">So rechnet der Preisrechner</h2>
                        <p className="text-gray-700 leading-relaxed mb-6">
                            Viele Studios orientieren sich bei den Preisen an der Konkurrenz. Ob der Preis die eigenen Kosten
                            deckt, zeigt erst die Kalkulation von unten: Was kostet dein Studio im Monat, was willst du
                            verdienen und wie viele Stunden kannst du tatsächlich verkaufen?
                        </p>
                        <div className="grid md:grid-cols-2 gap-4">
                            {[
                                'Fixkosten und Einkommen ergeben den Betrag, den dein Studio jeden Monat einspielen muss.',
                                'Arbeitszeit mal Auslastung ergibt die Stunden, die du wirklich verkaufst.',
                                'Beides zusammen ergibt deinen nötigen Stundensatz.',
                                'Dauer, Material und Umsatzsteuer machen daraus den Mindestpreis je Behandlung.',
                            ].map((item) => (
                                <div key={item} className="flex items-start gap-3 bg-gray-50 border border-gray-100 rounded-xl p-4">
                                    <CheckCircle className="h-5 w-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                                    <span className="text-gray-700">{item}</span>
                                </div>
                            ))}
                        </div>
                        <p className="text-gray-700 leading-relaxed mt-6">
                            Mehr zur Preisfindung liest du in den Artikeln{' '}
                            <Link href="/blog/preisgestaltung-kosmetikbehandlungen" className="text-indigo-600 hover:text-indigo-700 underline underline-offset-2">
                                Preisgestaltung für Kosmetikbehandlungen
                            </Link>{' '}
                            und{' '}
                            <Link href="/blog/preiserhoehung-kosmetikstudio" className="text-indigo-600 hover:text-indigo-700 underline underline-offset-2">
                                Preiserhöhung im Kosmetikstudio
                            </Link>
                            .
                        </p>
                    </div>
                </section>

                <section className="py-16 bg-white">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-3xl font-bold text-gray-900 mb-8">Häufige Fragen</h2>
                        <div className="space-y-4">
                            {faqs.map((faq) => (
                                <div key={faq.question} className="border border-gray-100 rounded-xl p-5">
                                    <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <Footer />
            </div>
        </div>
    );
}
