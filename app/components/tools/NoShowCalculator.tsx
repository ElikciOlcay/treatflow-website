'use client';

import { useMemo, useState } from 'react';
import LeadDownloadForm from '@/app/components/LeadDownloadForm';
import { SHORT_DISCLAIMER } from '@/lib/leadMagnets';
import { NO_SHOW_RECHNER_LEAD_SOURCE, calculateNoShows, sanitizeNoShowInput } from '@/lib/noShowRechner';
import { formatEuro } from '@/lib/preisrechner';

type FormValues = {
    appointmentsPerWeek: string;
    noShowsPerWeek: string;
    averagePrice: string;
    weeksOff: string;
    reduction: string;
};

const DEFAULTS: FormValues = {
    appointmentsPerWeek: '40',
    noShowsPerWeek: '3',
    averagePrice: '80',
    weeksOff: '6',
    reduction: '50',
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
}: {
    id: string;
    label: string;
    hint?: string;
    unit: string;
    value: string;
    onChange: (value: string) => void;
    step?: string;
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
                    onChange={(e) => onChange(e.target.value)}
                    className={`${inputClass} pr-20`}
                />
                <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                    {unit}
                </span>
            </div>
            {hint && <p className="mt-1 text-xs text-gray-500">{hint}</p>}
        </div>
    );
}

export default function NoShowCalculator() {
    const [values, setValues] = useState<FormValues>(DEFAULTS);
    const set = (key: keyof FormValues) => (value: string) => setValues((prev) => ({ ...prev, [key]: value }));

    const input = useMemo(() => sanitizeNoShowInput(values), [values]);
    const result = useMemo(() => calculateNoShows(values), [values]);
    const count = (value: number) => Math.round(value).toLocaleString('de-DE');

    return (
        <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-6">
                <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8">
                    <h2 className="text-xl font-bold text-gray-900 mb-5">Deine Zahlen</h2>
                    <div className="space-y-4">
                        <NumberField
                            id="ns-appointments"
                            label="Termine pro Woche"
                            unit="Termine"
                            value={values.appointmentsPerWeek}
                            onChange={set('appointmentsPerWeek')}
                        />
                        <NumberField
                            id="ns-noshows"
                            label="Ausfälle pro Woche"
                            hint="Nicht erschienen oder so kurzfristig abgesagt, dass der Platz leer blieb"
                            unit="Termine"
                            step="0.5"
                            value={values.noShowsPerWeek}
                            onChange={set('noShowsPerWeek')}
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <NumberField
                                id="ns-price"
                                label="Durchschnittspreis je Termin"
                                unit="€"
                                step="5"
                                value={values.averagePrice}
                                onChange={set('averagePrice')}
                            />
                            <NumberField
                                id="ns-weeks"
                                label="Freie Wochen pro Jahr"
                                hint="Urlaub, Feiertage, Krankheit"
                                unit="Wochen"
                                value={values.weeksOff}
                                onChange={set('weeksOff')}
                            />
                        </div>
                        <div>
                            <label htmlFor="ns-reduction" className="flex items-baseline justify-between text-sm font-medium text-gray-700 mb-1">
                                <span>Annahme: So viele Ausfälle lassen sich vermeiden</span>
                                <span className="tabular-nums text-indigo-600 font-semibold">{input.reduction} %</span>
                            </label>
                            <input
                                id="ns-reduction"
                                type="range"
                                min="0"
                                max="100"
                                step="5"
                                value={input.reduction}
                                onChange={(e) => set('reduction')(e.target.value)}
                                className="w-full accent-indigo-600"
                            />
                            <p className="mt-1 text-xs text-gray-500">
                                Das ist deine Annahme, kein Versprechen. Wie viel Erinnerungen, Anzahlung und klare
                                Stornoregeln bringen, hängt von deinem Studio ab.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="space-y-6 lg:sticky lg:top-28">
                <div className="bg-indigo-600 rounded-2xl p-6 sm:p-8 text-white">
                    <p className="text-sm font-medium text-indigo-100">Entgangener Umsatz pro Jahr</p>
                    <p className="mt-1 text-5xl font-bold tabular-nums" data-testid="loss-year">
                        {formatEuro(result.lossPerYear, 0)}
                    </p>
                    <p className="mt-1 text-sm text-indigo-100">
                        {count(result.noShowsPerYear)} ausgefallene Termine in {result.workWeeks} Arbeitswochen
                    </p>
                    <div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/20 pt-5">
                        <div>
                            <p className="text-xs text-indigo-100">Pro Monat</p>
                            <p className="text-xl font-semibold tabular-nums">{formatEuro(result.lossPerMonth, 0)}</p>
                        </div>
                        <div>
                            <p className="text-xs text-indigo-100">Ausfallquote</p>
                            <p className="text-xl font-semibold tabular-nums">
                                {result.rate.toLocaleString('de-DE', { maximumFractionDigits: 1 })} %
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 sm:p-8">
                    <p className="text-sm font-medium text-emerald-800">
                        Wenn du {input.reduction} % der Ausfälle vermeidest
                    </p>
                    <p className="mt-1 text-3xl font-bold text-gray-900 tabular-nums" data-testid="recovered-year">
                        {formatEuro(result.recoveredPerYear, 0)} <span className="text-base font-medium text-gray-600">mehr Umsatz pro Jahr</span>
                    </p>
                    <p className="mt-1 text-sm text-gray-600">
                        Das sind rund {count(result.recoveredAppointmentsPerYear)} Termine, die stattfinden statt auszufallen.
                    </p>
                </div>

                <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8">
                    <h2 className="text-xl font-bold text-gray-900 mb-1">So holst du den Umsatz zurück</h2>
                    <p className="text-gray-500 text-sm mb-5">
                        Das No-Show-Playbook zeigt Schritt für Schritt Erinnerungen, Anzahlung und Stornoregeln.
                        Kostenlos als PDF.
                    </p>
                    <LeadDownloadForm
                        downloadUrl="/downloads/no-show-playbook-kosmetikstudio.pdf"
                        leadSource={NO_SHOW_RECHNER_LEAD_SOURCE}
                        buttonText="No-Show-Playbook herunterladen"
                        successTitle="Dein No-Show-Playbook ist bereit!"
                        successDescription="Der Download startet automatisch. Falls nicht, klicke auf den Button unten."
                        disclaimerText={SHORT_DISCLAIMER}
                        compact
                        phoneOptional
                    />
                </div>
            </div>
        </div>
    );
}
