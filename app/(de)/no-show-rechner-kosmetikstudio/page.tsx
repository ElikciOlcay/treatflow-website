import type { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import { Calculator, CheckCircle } from 'lucide-react';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import NoShowCalculator from '@/app/components/tools/NoShowCalculator';

const URL = 'https://www.treatflow.io/no-show-rechner-kosmetikstudio';
const TITLE = 'No-Show-Rechner für Kosmetikstudios: Umsatzverlust berechnen';
const DESCRIPTION =
    'Kostenloser No-Show-Rechner für Kosmetikstudios: Termine, Ausfälle und Durchschnittspreis eingeben und sofort sehen, wie viel Umsatz pro Jahr verloren geht.';

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    keywords: [
        'no show rechner',
        'no show kosten berechnen',
        'terminausfall kosmetikstudio',
        'nicht erschienene termine kosten',
        'ausfallquote kosmetikstudio',
    ],
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, locale: 'de_DE' },
};

const faqs = [
    {
        question: 'Was zählt als No-Show?',
        answer:
            'Jeder Termin, zu dem niemand erscheint, und jede Absage, die so kurzfristig kommt, dass du den Platz nicht mehr vergeben kannst. Für deinen Umsatz macht beides keinen Unterschied: Die Zeit ist reserviert und bleibt unbezahlt.',
    },
    {
        question: 'Wie berechnet der Rechner den Verlust?',
        answer:
            'Ausfälle pro Woche mal Durchschnittspreis ergibt den entgangenen Umsatz pro Woche. Multipliziert mit deinen Arbeitswochen ergibt das den Verlust pro Jahr. Die Ausfallquote ist der Anteil der Ausfälle an allen gebuchten Terminen.',
    },
    {
        question: 'Woher weiß ich, wie viele Ausfälle ich habe?',
        answer:
            'Zähle die letzten vier Wochen in deinem Kalender durch und teile durch vier. Wenn du bisher nicht mitschreibst, markiere ab heute jeden ausgefallenen Termin. Nach einem Monat hast du eine belastbare Zahl.',
    },
    {
        question: 'Wie viele Ausfälle lassen sich vermeiden?',
        answer:
            'Das hängt von deinem Studio und deiner Kundschaft ab, deshalb stellst du den Wert im Rechner selbst ein. Die wirksamsten Hebel sind automatische Terminerinnerungen, eine Anzahlung bei der Buchung und klar kommunizierte Stornoregeln.',
    },
    {
        question: 'Ist der entgangene Umsatz gleich dem entgangenen Gewinn?',
        answer:
            'Nicht ganz. Bei einem Ausfall sparst du das Material, Miete und andere Fixkosten laufen aber weiter. Der größte Teil des entgangenen Umsatzes fehlt dir deshalb auch im Ergebnis.',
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
        name: 'No-Show-Rechner für Kosmetikstudios',
        url: URL,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        inLanguage: 'de',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    };

    return (
        <div className="min-h-screen bg-white">
            <Script id="faq-no-show-rechner" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <Script id="app-no-show-rechner" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
            <Navigation />

            <section className="pt-32 pb-16 bg-indigo-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mb-10">
                        <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium mb-6 bg-white text-gray-700 ring-1 ring-gray-200 font-medium">
                            <Calculator className="h-4 w-4 mr-2" />
                            Kostenloser Rechner
                        </div>
                        <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                            No-Show-Rechner für Kosmetikstudios: <span className="text-indigo-600">Was kosten dich ausgefallene Termine?</span>
                        </h1>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            Trage Termine, Ausfälle und deinen Durchschnittspreis ein. Der Rechner zeigt dir sofort, wie viel
                            Umsatz dir pro Jahr entgeht und wie viel du zurückholen kannst.
                        </p>
                    </div>
                    <NoShowCalculator />
                </div>
            </section>

            <section className="py-16 bg-white border-b border-gray-100">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-3">Warum sich das Nachrechnen lohnt</h2>
                    <p className="text-gray-700 leading-relaxed mb-6">
                        Zwei oder drei ausgefallene Termine pro Woche fallen im Alltag kaum auf. Aufs Jahr gerechnet ergeben
                        sie schnell einen fünfstelligen Betrag. Erst mit der Zahl vor Augen wird klar, wie viel eine
                        Erinnerung oder eine Anzahlung wert ist.
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                        {[
                            'Automatische Erinnerungen per E-Mail, SMS oder WhatsApp vor dem Termin',
                            'Anzahlung bei der Online-Buchung, die bei Nichterscheinen einbehalten wird',
                            'Stornoregeln, die schon bei der Buchung sichtbar sind',
                            'Warteliste, damit frei gewordene Plätze schnell wieder vergeben sind',
                        ].map((item) => (
                            <div key={item} className="flex items-start gap-3 bg-gray-50 border border-gray-100 rounded-xl p-4">
                                <CheckCircle className="h-5 w-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                                <span className="text-gray-700">{item}</span>
                            </div>
                        ))}
                    </div>
                    <p className="text-gray-700 leading-relaxed mt-6">
                        Mehr dazu im Artikel{' '}
                        <Link href="/blog/no-shows-reduzieren-kosmetikstudio" className="text-indigo-600 hover:text-indigo-700 underline underline-offset-2">
                            No-Shows im Kosmetikstudio reduzieren
                        </Link>
                        . Wie viel eine Behandlung mindestens kosten muss, zeigt der{' '}
                        <Link href="/preisrechner-kosmetikstudio" className="text-indigo-600 hover:text-indigo-700 underline underline-offset-2">
                            Preisrechner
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
    );
}
