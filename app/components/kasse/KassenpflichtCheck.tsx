'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import { DEMO_BOOKING_URL } from '@/app/i18n/market-access';

const TRIAL_URL = 'https://app.treatflow.io/auth/register?lang=de';

// Grenzen laut BAO § 131b bzw. USP/WKO: beide müssen überschritten sein
const JAHRES_GRENZE = 15000;
const BAR_GRENZE = 7500;

const inputClass =
    'w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors';

function parse(value: string): number | null {
    const cleaned = value.replace(/\./g, '').replace(',', '.').trim();
    if (!cleaned) return null;
    const n = Number(cleaned);
    return Number.isFinite(n) && n >= 0 ? n : null;
}

const euro = (n: number) =>
    new Intl.NumberFormat('de-AT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);

type Props = {
    /** Branche im Satz, z. B. „dein Nagelstudio“ */
    studio?: string;
    /** Kennung für die Auswertung (dataLayer) */
    source: string;
};

/**
 * Kurzer Check zur Registrierkassenpflicht in Österreich (zwei Umsatzgrenzen).
 * Orientierung, keine Steuerberatung.
 */
export default function KassenpflichtCheck({ studio = 'dein Studio', source }: Props) {
    const [jahr, setJahr] = useState('');
    const [bar, setBar] = useState('');
    const [shown, setShown] = useState(false);

    const jahrN = parse(jahr);
    const barN = parse(bar);
    const ready = jahrN !== null && barN !== null;
    const pflicht = ready && jahrN! > JAHRES_GRENZE && barN! > BAR_GRENZE;
    const knapp =
        ready && !pflicht && (jahrN! > JAHRES_GRENZE * 0.8 || barN! > BAR_GRENZE * 0.8);

    function check() {
        setShown(true);
        const w = window as Window & { dataLayer?: Record<string, unknown>[] };
        w.dataLayer = w.dataLayer || [];
        w.dataLayer.push({ event: 'kassenpflicht_check', source, result: pflicht ? 'pflicht' : 'keine_pflicht' });
    }

    return (
        <div className="not-prose rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-6 sm:p-8 shadow-sm">
            <p className="text-sm font-semibold text-indigo-600 mb-1">🇦🇹 Kurz-Check in 30 Sekunden</p>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Braucht {studio} eine Registrierkasse?</h3>
            <p className="text-gray-600 mb-6">
                Trag deine Umsätze pro Jahr ein, geschätzt reicht. Als Barumsatz zählen Bargeld, Bankomat- und
                Kreditkarte vor Ort und eingelöste eigene Gutscheine. Überweisung und PayPal zählen nicht.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-5">
                <div>
                    <label htmlFor={`${source}-jahr`} className="block text-sm font-medium text-gray-700 mb-1">
                        Jahresumsatz gesamt
                    </label>
                    <div className="relative">
                        <input
                            id={`${source}-jahr`}
                            inputMode="decimal"
                            placeholder="z. B. 40000"
                            value={jahr}
                            onChange={(e) => { setJahr(e.target.value); setShown(false); }}
                            className={inputClass}
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">€</span>
                    </div>
                </div>
                <div>
                    <label htmlFor={`${source}-bar`} className="block text-sm font-medium text-gray-700 mb-1">
                        Davon Barumsatz (Bar + Karte vor Ort)
                    </label>
                    <div className="relative">
                        <input
                            id={`${source}-bar`}
                            inputMode="decimal"
                            placeholder="z. B. 30000"
                            value={bar}
                            onChange={(e) => { setBar(e.target.value); setShown(false); }}
                            className={inputClass}
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">€</span>
                    </div>
                </div>
            </div>

            <button
                type="button"
                onClick={check}
                disabled={!ready}
                className="w-full sm:w-auto bg-gray-950 text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
                Jetzt prüfen
            </button>

            {shown && ready && (
                <div
                    className={`mt-6 rounded-xl p-5 border ${
                        pflicht ? 'bg-amber-50 border-amber-200' : 'bg-green-50 border-green-200'
                    }`}
                    aria-live="polite"
                >
                    <div className="flex gap-3">
                        {pflicht ? (
                            <AlertTriangle className="h-6 w-6 text-amber-600 flex-shrink-0" />
                        ) : (
                            <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0" />
                        )}
                        <div>
                            {pflicht ? (
                                <>
                                    <p className="font-semibold text-gray-900">
                                        Wahrscheinlich ja: Beide Grenzen sind überschritten.
                                    </p>
                                    <p className="text-gray-700 mt-1 text-sm leading-relaxed">
                                        {euro(jahrN!)} liegt über {euro(JAHRES_GRENZE)} und {euro(barN!)} Barumsatz
                                        über {euro(BAR_GRENZE)}. Die Pflicht beginnt mit dem vierten Monat nach Ende
                                        des Voranmeldungszeitraums, in dem du die Grenzen zum ersten Mal überschreitest.
                                        Dann brauchst du eine Registrierkasse mit RKSV-Sicherheitseinrichtung.
                                    </p>
                                </>
                            ) : (
                                <>
                                    <p className="font-semibold text-gray-900">
                                        Nach deinen Zahlen noch nicht.
                                    </p>
                                    <p className="text-gray-700 mt-1 text-sm leading-relaxed">
                                        Erst wenn der Jahresumsatz über {euro(JAHRES_GRENZE)} <strong>und</strong> der
                                        Barumsatz über {euro(BAR_GRENZE)} liegt, gilt die Registrierkassenpflicht.
                                        Einen Beleg musst du aber schon ab der ersten Barzahlung ausstellen.
                                        {knapp && ' Du bist nah an der Grenze – plan die Kasse lieber jetzt ein als mitten in der Saison.'}
                                    </p>
                                </>
                            )}
                        </div>
                    </div>

                    <div className="mt-5 flex flex-col sm:flex-row gap-3">
                        <a
                            href={DEMO_BOOKING_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center bg-indigo-600 text-white px-5 py-3 rounded-full font-semibold hover:bg-indigo-700 transition-colors"
                        >
                            Kasse in 20 Min. zeigen lassen
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </a>
                        <a
                            href={TRIAL_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center border border-gray-300 bg-white text-gray-800 px-5 py-3 rounded-full font-semibold hover:border-indigo-600 hover:text-indigo-600 transition-colors"
                        >
                            Kostenlos testen
                        </a>
                    </div>
                </div>
            )}

            <p className="flex gap-2 text-xs text-gray-500 mt-5">
                <Info className="h-4 w-4 flex-shrink-0" />
                Orientierung nach BAO § 131b und den Angaben von USP und WKO. Keine Steuerberatung – Grenzfälle
                klärst du mit deiner Steuerberatung.
            </p>
        </div>
    );
}
