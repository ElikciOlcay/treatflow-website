'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Download, Loader2, Lock } from 'lucide-react';
import { trackConversion } from '@/lib/analytics/conversions';
import { normalizePhone, PHONE_COUNTRIES, type PhoneCountryCode } from '@/lib/phone';
import {
    PREISRECHNER_LEAD_SOURCE,
    calculatePrice,
    formatEuro,
    sanitizePriceInput,
    utilizationScenarios,
} from '@/lib/preisrechner';

const UNLOCK_KEY = 'tf_preisrechner_unlocked';
const STUDIO_KEY = 'tf_preisrechner_studio';

type FormValues = {
    fixedCosts: string;
    income: string;
    workDaysPerWeek: string;
    hoursPerDay: string;
    weeksOff: string;
    utilization: string;
    durationMinutes: string;
    materialCost: string;
    vatRate: string;
    currentPrice: string;
};

const DEFAULTS: FormValues = {
    fixedCosts: '1500',
    income: '2500',
    workDaysPerWeek: '5',
    hoursPerDay: '7',
    weeksOff: '6',
    utilization: '65',
    durationMinutes: '60',
    materialCost: '5',
    vatRate: '19',
    currentPrice: '',
};

const inputClass =
    'w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors';

function NumberField({
    id,
    label,
    hint,
    unit,
    value,
    onChange,
    step = '1',
    placeholder,
}: {
    id: string;
    label: string;
    hint?: string;
    unit: string;
    value: string;
    onChange: (value: string) => void;
    step?: string;
    placeholder?: string;
}) {
    return (
        <div>
            <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
                {label}
            </label>
            <div className="relative">
                <input
                    id={id}
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step={step}
                    value={value}
                    placeholder={placeholder}
                    onChange={(e) => onChange(e.target.value)}
                    className={`${inputClass} pr-16`}
                />
                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                    {unit}
                </span>
            </div>
            {hint && <p className="mt-1 text-xs text-gray-500">{hint}</p>}
        </div>
    );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
    return (
        <div className="flex items-baseline justify-between gap-4 py-2 border-b border-gray-100 last:border-0">
            <span className="text-sm text-gray-600">{label}</span>
            <span className={`text-sm tabular-nums ${strong ? 'font-semibold text-gray-900' : 'text-gray-800'}`}>
                {value}
            </span>
        </div>
    );
}

export default function PriceCalculator() {
    const [values, setValues] = useState<FormValues>(DEFAULTS);
    const [unlocked, setUnlocked] = useState(false);

    const [email, setEmail] = useState('');
    const [studioName, setStudioName] = useState('');
    const [phone, setPhone] = useState('');
    const [phoneCountry, setPhoneCountry] = useState<PhoneCountryCode>('AT');
    const [contactConsent, setContactConsent] = useState(false);
    const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
    const [errorMsg, setErrorMsg] = useState('');
    const [pdfStatus, setPdfStatus] = useState<'idle' | 'loading' | 'error'>('idle');

    /** Lädt das Preisblatt mit den aktuellen Eingaben und dem Studio-Namen als PDF herunter. */
    const downloadPdf = async (name: string) => {
        setPdfStatus('loading');
        try {
            const res = await fetch('/api/preisrechner/pdf', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ values, studioName: name }),
            });
            if (!res.ok) throw new Error(String(res.status));
            const url = URL.createObjectURL(await res.blob());
            const link = document.createElement('a');
            link.href = url;
            link.download = 'preisblatt-treatflow.pdf';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            setTimeout(() => URL.revokeObjectURL(url), 10_000);
            setPdfStatus('idle');
        } catch {
            setPdfStatus('error');
        }
    };

    useEffect(() => {
        try {
            if (window.sessionStorage.getItem(UNLOCK_KEY) === '1') {
                setUnlocked(true);
                setStudioName(window.sessionStorage.getItem(STUDIO_KEY) || '');
            }
        } catch {
            // Speicher nicht verfügbar: Formular bleibt sichtbar
        }
    }, []);

    const set = (key: keyof FormValues) => (value: string) => setValues((prev) => ({ ...prev, [key]: value }));

    const input = useMemo(() => sanitizePriceInput(values), [values]);
    const result = useMemo(() => calculatePrice(values), [values]);
    const scenarios = useMemo(() => utilizationScenarios(values), [values]);
    const vatLabel = input.vatRate > 0 ? `inkl. ${input.vatRate} % USt` : 'ohne USt';

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (phone.trim() && !normalizePhone(phone, phoneCountry)) {
            setErrorMsg('Bitte gib eine gültige Telefonnummer ein oder lass das Feld leer.');
            setStatus('error');
            return;
        }
        setStatus('loading');
        setErrorMsg('');
        try {
            const res = await fetch('/api/lead-magnet', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email,
                    studioName,
                    phone,
                    phoneCountry,
                    leadSource: PREISRECHNER_LEAD_SOURCE,
                    contactConsent: true,
                }),
            });
            const data = await res.json().catch(() => null);
            if (!res.ok) {
                setErrorMsg(data?.error || 'Ein Fehler ist aufgetreten.');
                setStatus('error');
                return;
            }
            setUnlocked(true);
            setStatus('idle');
            trackConversion('lead_magnet_download', { source: PREISRECHNER_LEAD_SOURCE });
            try {
                window.sessionStorage.setItem(UNLOCK_KEY, '1');
                window.sessionStorage.setItem(STUDIO_KEY, studioName.trim());
            } catch {
                // ohne Speicher gilt die Freischaltung bis zum Neuladen
            }
            // Wie bei den anderen Downloads startet das PDF direkt nach dem Absenden.
            void downloadPdf(studioName.trim());
        } catch {
            setErrorMsg('Verbindungsfehler. Bitte versuche es erneut.');
            setStatus('error');
        }
    };

    return (
        <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Eingaben */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 print:hidden">
                <h2 className="text-xl font-bold text-gray-900 mb-5">Deine Zahlen</h2>
                <div className="space-y-4">
                    <NumberField
                        id="pr-fixed"
                        label="Fixkosten pro Monat"
                        hint="Miete, Versicherungen, Software, Marketing, Steuerberatung"
                        unit="€"
                        step="50"
                        value={values.fixedCosts}
                        onChange={set('fixedCosts')}
                    />
                    <NumberField
                        id="pr-income"
                        label="Gewünschtes Einkommen pro Monat"
                        hint="Vor deinen eigenen Steuern und der Sozialversicherung"
                        unit="€"
                        step="50"
                        value={values.income}
                        onChange={set('income')}
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <NumberField
                            id="pr-days"
                            label="Arbeitstage pro Woche"
                            unit="Tage"
                            value={values.workDaysPerWeek}
                            onChange={set('workDaysPerWeek')}
                        />
                        <NumberField
                            id="pr-hours"
                            label="Stunden pro Tag"
                            unit="Std."
                            step="0.5"
                            value={values.hoursPerDay}
                            onChange={set('hoursPerDay')}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <NumberField
                            id="pr-weeks"
                            label="Freie Wochen pro Jahr"
                            hint="Urlaub, Feiertage, Krankheit"
                            unit="Wochen"
                            value={values.weeksOff}
                            onChange={set('weeksOff')}
                        />
                        <NumberField
                            id="pr-utilization"
                            label="Auslastung"
                            hint="Anteil der Zeit mit bezahlten Behandlungen"
                            unit="%"
                            step="5"
                            value={values.utilization}
                            onChange={set('utilization')}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <NumberField
                            id="pr-duration"
                            label="Dauer der Behandlung"
                            hint="Inkl. Vor- und Nachbereitung"
                            unit="Min."
                            step="5"
                            value={values.durationMinutes}
                            onChange={set('durationMinutes')}
                        />
                        <NumberField
                            id="pr-material"
                            label="Material je Behandlung"
                            unit="€"
                            step="0.5"
                            value={values.materialCost}
                            onChange={set('materialCost')}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="pr-vat" className="block text-sm font-medium text-gray-700 mb-1">
                                Umsatzsteuer
                            </label>
                            <select
                                id="pr-vat"
                                value={values.vatRate}
                                onChange={(e) => set('vatRate')(e.target.value)}
                                className={`${inputClass} bg-white`}
                            >
                                <option value="19">19 % (Deutschland)</option>
                                <option value="20">20 % (Österreich)</option>
                                <option value="0">Keine (Kleinunternehmen)</option>
                            </select>
                        </div>
                        <NumberField
                            id="pr-current"
                            label="Dein heutiger Preis"
                            hint="Optional, für den Vergleich"
                            unit="€"
                            placeholder="z. B. 79"
                            value={values.currentPrice}
                            onChange={set('currentPrice')}
                        />
                    </div>
                </div>
            </div>

            {/* Ergebnis */}
            <div className="space-y-6 lg:sticky lg:top-28">
                <div className="bg-indigo-600 rounded-2xl p-6 sm:p-8 text-white print:bg-white print:text-gray-900 print:border print:border-gray-300">
                    <p className="text-sm font-medium text-indigo-100 print:text-gray-500">
                        Mindestpreis für diese Behandlung
                    </p>
                    <p className="mt-1 text-5xl font-bold tabular-nums" data-testid="min-price">
                        {formatEuro(result.minPriceGross)}
                    </p>
                    <p className="mt-1 text-sm text-indigo-100 print:text-gray-500">
                        {vatLabel} · {input.durationMinutes} Minuten
                    </p>
                    <div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/20 pt-5 print:border-gray-200">
                        <div>
                            <p className="text-xs text-indigo-100 print:text-gray-500">Nötiger Stundensatz (netto)</p>
                            <p className="text-xl font-semibold tabular-nums">{formatEuro(result.hourlyRateNet)}</p>
                        </div>
                        <div>
                            <p className="text-xs text-indigo-100 print:text-gray-500">Behandlungen pro Monat</p>
                            <p className="text-xl font-semibold tabular-nums">
                                {Math.round(result.treatmentsPerMonth).toLocaleString('de-DE')}
                            </p>
                        </div>
                    </div>
                </div>

                {unlocked ? (
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8" data-testid="price-sheet">
                        <div className="flex items-start justify-between gap-4 mb-4">
                            <h2 className="text-xl font-bold text-gray-900">Dein Preisblatt</h2>
                            <button
                                type="button"
                                onClick={() => downloadPdf(studioName.trim())}
                                disabled={pdfStatus === 'loading'}
                                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors disabled:opacity-60 print:hidden"
                            >
                                {pdfStatus === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
                                Als PDF herunterladen
                            </button>
                        </div>
                        {pdfStatus === 'error' && (
                            <p className="mb-3 text-sm text-red-600">Das PDF konnte nicht erzeugt werden. Bitte versuche es erneut.</p>
                        )}

                        <h3 className="text-sm font-semibold text-gray-900 mb-1">So setzt sich der Preis zusammen</h3>
                        <Row label="Arbeitsstunden pro Monat" value={`${result.workHoursPerMonth.toLocaleString('de-DE', { maximumFractionDigits: 1 })} Std.`} />
                        <Row label={`davon mit Behandlungen belegt (${input.utilization} %)`} value={`${result.billableHoursPerMonth.toLocaleString('de-DE', { maximumFractionDigits: 1 })} Std.`} />
                        <Row label="Fixkosten + Einkommen pro Monat" value={formatEuro(result.targetPerMonth, 0)} />
                        <Row label="Nötiger Stundensatz (netto)" value={formatEuro(result.hourlyRateNet)} />
                        <Row label={`Zeitanteil der Behandlung (${input.durationMinutes} Min.)`} value={formatEuro(result.minPriceNet - input.materialCost)} />
                        <Row label="Material" value={formatEuro(input.materialCost)} />
                        <Row label="Mindestpreis netto" value={formatEuro(result.minPriceNet)} />
                        <Row label={`Mindestpreis ${vatLabel}`} value={formatEuro(result.minPriceGross)} strong />

                        {result.current && (
                            <>
                                <h3 className="text-sm font-semibold text-gray-900 mt-6 mb-1">Vergleich mit deinem heutigen Preis</h3>
                                <Row label="Heutiger Preis" value={formatEuro(result.current.priceGross)} />
                                <Row
                                    label={result.current.diffPerTreatment >= 0 ? 'Über dem Mindestpreis' : 'Unter dem Mindestpreis'}
                                    value={`${formatEuro(Math.abs(result.current.diffPerTreatment))} je Behandlung`}
                                />
                                <Row
                                    label={result.current.diffPerMonth >= 0 ? 'Spielraum pro Monat (netto)' : 'Fehlbetrag pro Monat (netto)'}
                                    value={formatEuro(Math.abs(result.current.diffPerMonth), 0)}
                                    strong
                                />
                                <Row
                                    label="Auslastung, ab der dein Preis reicht"
                                    value={
                                        result.current.breakEvenUtilization === null
                                            ? 'Preis deckt das Material nicht'
                                            : result.current.breakEvenUtilization > 100
                                              ? 'Mit dieser Arbeitszeit nicht erreichbar'
                                              : `${Math.ceil(result.current.breakEvenUtilization)} %`
                                    }
                                />
                            </>
                        )}

                        <h3 className="text-sm font-semibold text-gray-900 mt-6 mb-1">Mindestpreis je nach Auslastung</h3>
                        {scenarios.map((row) => (
                            <Row
                                key={row.utilization}
                                label={`${row.utilization} % Auslastung · ${Math.round(row.treatmentsPerMonth)} Behandlungen pro Monat`}
                                value={formatEuro(row.minPriceGross)}
                            />
                        ))}

                        <p className="mt-5 text-xs text-gray-400 leading-relaxed">
                            Der Rechner ist eine Orientierungshilfe und ersetzt keine Steuer- oder Unternehmensberatung.
                        </p>

                        <div className="mt-6 border-t border-gray-100 pt-6 print:hidden">
                            <p className="text-gray-700 font-medium mb-3">
                                Preise, Leistungen und Auslastung an einem Ort im Blick behalten?
                            </p>
                            <div className="flex flex-col sm:flex-row gap-3">
                                <a
                                    href="https://app.treatflow.io/auth/register?lang=de"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors"
                                >
                                    Treatflow 14 Tage kostenlos testen
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </a>
                                <Link
                                    href="/preisliste-vorlage-kosmetikstudio-pdf"
                                    className="inline-flex items-center justify-center border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:border-indigo-300 hover:text-indigo-600 transition-colors"
                                >
                                    Preislisten-Vorlage
                                </Link>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 print:hidden">
                        <h2 className="text-xl font-bold text-gray-900 mb-1">Preisblatt freischalten</h2>
                        <p className="text-gray-500 text-sm mb-4">Kostenlos, mit deinen Zahlen und als PDF zum Herunterladen.</p>
                        <ul className="space-y-2 mb-5">
                            {[
                                'Aufschlüsselung: Zeit, Material, Steuer',
                                'Vergleich mit deinem heutigen Preis',
                                'Mindestpreis bei 50, 65 und 80 % Auslastung',
                            ].map((item) => (
                                <li key={item} className="flex items-center gap-3 text-sm text-gray-700">
                                    <CheckCircle className="h-4 w-4 text-indigo-600 flex-shrink-0" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <form onSubmit={handleSubmit} className="space-y-3">
                            <div>
                                <label htmlFor="pr-email" className="block text-sm font-medium text-gray-700 mb-1">
                                    E-Mail-Adresse *
                                </label>
                                <input
                                    id="pr-email"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="deine@email.de"
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label htmlFor="pr-phone" className="block text-sm font-medium text-gray-700 mb-1">
                                    Telefonnummer <span className="text-gray-400">(optional)</span>
                                </label>
                                <div className="flex gap-2">
                                    <select
                                        aria-label="Ländervorwahl"
                                        value={phoneCountry}
                                        onChange={(e) => setPhoneCountry(e.target.value as PhoneCountryCode)}
                                        className="px-3 py-3 border border-gray-300 rounded-xl bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                                    >
                                        {PHONE_COUNTRIES.map((c) => (
                                            <option key={c.code} value={c.code}>
                                                {c.label}
                                            </option>
                                        ))}
                                    </select>
                                    <input
                                        id="pr-phone"
                                        type="tel"
                                        inputMode="tel"
                                        autoComplete="tel"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        placeholder="660 1234567"
                                        className={`min-w-0 flex-1 ${inputClass}`}
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="pr-studio" className="block text-sm font-medium text-gray-700 mb-1">
                                    Studio-Name <span className="text-gray-400">(optional)</span>
                                </label>
                                <input
                                    id="pr-studio"
                                    type="text"
                                    value={studioName}
                                    onChange={(e) => setStudioName(e.target.value)}
                                    className={inputClass}
                                />
                            </div>
                            <label className="flex items-start gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={contactConsent}
                                    onChange={(e) => setContactConsent(e.target.checked)}
                                    className="mt-1 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                />
                                <span className="text-sm text-gray-600 leading-relaxed">
                                    Ich bin damit einverstanden, dass Treatflow mich bzw. mein Studio per E-Mail und,
                                    falls ich eine Nummer angebe, telefonisch (auch über einen KI-Telefonassistenten)
                                    kontaktieren darf (z. B. zu Treatflow und relevanten Studio-Themen). Die Einwilligung
                                    kann jederzeit widerrufen werden.{' '}
                                    <Link href="/datenschutz" className="text-indigo-600 hover:text-indigo-700 underline underline-offset-2">
                                        Datenschutzerklärung
                                    </Link>
                                </span>
                            </label>
                            {status === 'error' && <p className="text-red-600 text-sm">{errorMsg}</p>}
                            <button
                                type="submit"
                                disabled={status === 'loading' || !contactConsent}
                                className="w-full bg-indigo-600 text-white px-6 py-4 rounded-xl font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center"
                            >
                                {status === 'loading' ? (
                                    <>
                                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                        Wird verarbeitet...
                                    </>
                                ) : (
                                    'Preisblatt als PDF erhalten'
                                )}
                            </button>
                        </form>
                        <div className="flex items-center gap-2 mt-3 text-xs text-gray-500">
                            <Lock className="h-3 w-3 flex-shrink-0" />
                            <span>Deine Daten werden nicht an Dritte weitergegeben.</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
