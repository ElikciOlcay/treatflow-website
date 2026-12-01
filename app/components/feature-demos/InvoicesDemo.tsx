'use client';

import { Check, Mail, QrCode } from 'lucide-react';
import { DemoGlow, DemoStepper, DemoWindow, DrawCheck, useDemoSteps } from './shared';

/** Entwurf aus dem Termin → abgeschlossen und gesendet → bezahlt (≈ 10 s) */
const DURATIONS = [3200, 3600, 3400] as const;

/** Die Rechnungen-App gibt es nur für Deutschland und Österreich, die Szene ist deshalb nur deutsch. */
const STEPS = ['Aus dem Termin', 'Abschließen', 'Bezahlt'] as const;

const STATUS = [
    { label: 'Entwurf', tone: 'bg-gray-100 text-gray-600' },
    { label: 'Offen · fällig in 14 Tagen', tone: 'bg-amber-100 text-amber-700' },
    { label: 'Bezahlt', tone: 'bg-emerald-100 text-emerald-700' },
] as const;

const NOTES = ['Leistungen und Preise aus dem Termin übernommen', 'Als PDF per E-Mail gesendet', 'Zahlung per Überweisung eingegangen'] as const;

const ITEMS = [
    ['Hydrafacial', '129,00 €'],
    ['Pflegeserum 30 ml', '39,00 €'],
] as const;

/** Hero-Szene der Rechnungen-Seite: eine Rechnung vom Entwurf bis zur Zahlung. */
export default function InvoicesDemo() {
    const { ref, step, cycle, playing, goTo } = useDemoSteps(DURATIONS);
    const status = STATUS[step];

    return (
        <div ref={ref} className="relative mx-auto w-full max-w-[30rem] pb-4 pt-10 sm:pt-12">
            <p className="sr-only">
                Beispiel für eine Rechnung in Treatflow: Aus dem Termin von Laura Becker bei Studio Aurora entsteht ein Entwurf mit Hydrafacial und Pflegeserum. Nach dem
                Abschließen bekommt die Rechnung ihre Nummer und geht als PDF per E-Mail raus, danach wird sie als bezahlt markiert.
            </p>
            <DemoGlow />

            <div className="relative" aria-hidden="true">
                <DemoWindow
                    title="Rechnungen"
                    subtitle={STEPS[step]}
                    status={
                        <>
                            <span className="h-2 w-2 rounded-full bg-emerald-500" />
                            Studio Aurora
                        </>
                    }
                >
                    <div className="bg-gray-50/60 p-3 sm:p-4">
                        <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
                            <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                    <p className="text-base font-bold text-gray-900">Rechnung</p>
                                    <p className="mt-0.5 text-[11px] tabular-nums text-gray-500">
                                        {step === 0 ? 'Nummer wird beim Abschließen vergeben' : 'Nr. RE-2026-0142 · 01.12.2026'}
                                    </p>
                                </div>
                                <span key={`${cycle}-${step}`} className={`tf-ui-pop flex-shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${status.tone}`}>
                                    {status.label}
                                </span>
                            </div>

                            <p className="mt-4 text-[11px] text-gray-500">An</p>
                            <p className="text-xs font-medium text-gray-900">Laura Becker</p>

                            <ul className="mt-4 divide-y divide-gray-100 border-y border-gray-100 text-xs">
                                {ITEMS.map(([name, price]) => (
                                    <li key={name} className="flex justify-between gap-3 py-2">
                                        <span className="truncate text-gray-800">{name}</span>
                                        <span className="flex-shrink-0 tabular-nums text-gray-900">{price}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-3 flex items-end justify-between gap-3">
                                <div className="flex items-center gap-2 text-[10px] leading-tight text-gray-500">
                                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-md border border-gray-200 text-gray-700">
                                        <QrCode className="h-6 w-6" />
                                    </span>
                                    QR-Code für
                                    <br />
                                    die Überweisung
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] text-gray-500">Gesamt inkl. USt.</p>
                                    <p className="text-lg font-bold tabular-nums text-gray-900">168,00 €</p>
                                </div>
                            </div>
                        </div>

                        <p key={`note-${cycle}-${step}`} className="tf-ui-line-in mt-3 flex items-center gap-2 text-[11px] text-gray-600">
                            {step === 1 ? (
                                <Mail className="h-3.5 w-3.5 flex-shrink-0 text-indigo-500" />
                            ) : step === 2 ? (
                                <span className="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500">
                                    <DrawCheck className="h-2.5 w-2.5" color="white" />
                                </span>
                            ) : (
                                <Check className="h-3.5 w-3.5 flex-shrink-0 text-emerald-500" strokeWidth={3} />
                            )}
                            {NOTES[step]}
                        </p>
                    </div>
                </DemoWindow>
            </div>

            <DemoStepper labels={STEPS} durations={DURATIONS} step={step} cycle={cycle} playing={playing} onSelect={goTo} stepAriaPrefix="Schritt" />
        </div>
    );
}
