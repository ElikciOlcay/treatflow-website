import { ArrowRight, CheckCircle } from 'lucide-react';
import { DEMO_BOOKING_URL } from '@/app/i18n/market-access';

const TRIAL_URL = 'https://app.treatflow.io/auth/register?lang=de';

type Props = {
    title?: string;
    text?: string;
    points?: string[];
    variant?: 'light' | 'dark';
};

const DEFAULT_POINTS = [
    'RKSV (AT) und TSE (DE) über Fiskaly',
    'Kassieren direkt aus dem Termin',
    'Persönliche Einrichtung aus Salzburg',
    '7 Tage Testmodus ohne Einrichtungsgebühr',
];

/** Kompakte Handlungsaufforderung für Ratgeber-Artikel rund um die Kasse. */
export default function KasseCtaBox({
    title = 'Registrierkasse, Termine und Kundenkartei in einem System',
    text = 'Die Treatflow-Kasse ist ein Zusatz zum Booking-Plan: 39 €/Monat zzgl. USt., einmalig 149 € Einrichtung, keine Gebühr pro Verkauf.',
    points = DEFAULT_POINTS,
    variant = 'light',
}: Props) {
    const dark = variant === 'dark';
    return (
        <div
            className={`not-prose my-12 rounded-2xl p-6 sm:p-8 ${
                dark
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                    : 'bg-white border-2 border-indigo-100 shadow-sm'
            }`}
        >
            <h3 className={`text-2xl font-bold mb-2 ${dark ? 'text-white' : 'text-gray-900'}`}>{title}</h3>
            <p className={`mb-5 ${dark ? 'text-indigo-100' : 'text-gray-600'}`}>{text}</p>
            <ul className="grid sm:grid-cols-2 gap-2 mb-6">
                {points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm">
                        <CheckCircle className={`h-5 w-5 flex-shrink-0 ${dark ? 'text-white' : 'text-green-500'}`} />
                        <span className={dark ? 'text-white' : 'text-gray-700'}>{p}</span>
                    </li>
                ))}
            </ul>
            <div className="flex flex-col sm:flex-row gap-3">
                <a
                    href={DEMO_BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center px-6 py-3 rounded-full font-semibold transition-colors ${
                        dark ? 'bg-white text-gray-950 hover:bg-gray-100' : 'bg-gray-950 text-white hover:bg-gray-800'
                    }`}
                >
                    Kostenlose Demo buchen
                    <ArrowRight className="ml-2 h-4 w-4" />
                </a>
                <a
                    href={TRIAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center px-6 py-3 rounded-full font-semibold transition-colors ${
                        dark
                            ? 'border-2 border-white text-white hover:bg-white hover:text-indigo-600'
                            : 'border border-gray-300 text-gray-800 hover:border-indigo-600 hover:text-indigo-600'
                    }`}
                >
                    14 Tage kostenlos testen
                </a>
            </div>
        </div>
    );
}
