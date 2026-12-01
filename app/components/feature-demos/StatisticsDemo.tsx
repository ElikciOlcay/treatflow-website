'use client';

import { CalendarDays, TrendingUp } from 'lucide-react';
import type { SiteMarket } from '@/app/site/content/shared';
import { DemoGlow, DemoStepper, DemoWindow, pickLabels, useDemoSteps, type DemoLabels, type FeatureDemoProps } from './shared';

/** Übersicht → Termine → Leistungen (≈ 11 s) */
const DURATIONS = [3800, 3600, 3600] as const;

const LOCALES: Record<SiteMarket, string> = {
    de: 'de-DE',
    en: 'en-GB',
    tr: 'tr-TR',
    nl: 'nl-NL',
    it: 'it-IT',
    pl: 'pl-PL',
    es: 'es-ES',
    fr: 'fr-FR',
};

/** Umsatz pro Woche (Höhe in %) */
const REVENUE_BARS = [46, 58, 52, 71, 64, 83, 76, 92] as const;
/** Termine je Wochentag Mo–Sa (Höhe in %), Donnerstag ist der stärkste Tag */
const WEEKDAY_BARS = [48, 62, 70, 96, 81, 55] as const;
const PEAK_DAY = 3;
/** Anteil am Umsatz je Leistung */
const SERVICE_SHARES = [0.34, 0.26, 0.19, 0.12] as const;

type Labels = {
    sr: string;
    stepAria: string;
    title: string;
    steps: [string, string, string];
    range: string;
    kpis: [string, string, string, string];
    compared: string;
    revenueChart: string;
    weekdays: [string, string, string, string, string, string];
    weekdayChart: string;
    peak: string;
    servicesTitle: string;
    services: [string, string, string, string];
};

const LABELS: DemoLabels<Labels> = {
    de: {
        sr: 'Beispiel für die Statistiken in Treatflow: Kennzahlen zu Umsatz, Terminen, neuen Kunden und No-Shows der letzten 30 Tage im Vergleich zum Vorzeitraum, Termine nach Wochentag und Umsatz nach Leistung.',
        stepAria: 'Schritt',
        title: 'Statistiken',
        steps: ['Übersicht', 'Termine', 'Leistungen'],
        range: 'Letzte 30 Tage',
        kpis: ['Umsatz', 'Termine', 'Neue Kunden', 'No-Show-Rate'],
        compared: 'zum Vorzeitraum',
        revenueChart: 'Umsatz pro Woche',
        weekdays: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
        weekdayChart: 'Termine nach Wochentag',
        peak: 'Stärkster Tag: Donnerstag',
        servicesTitle: 'Umsatz nach Leistung',
        services: ['Hydrafacial', 'Microneedling', 'Laser-Haarentfernung', 'Wimpernlifting'],
    },
    en: {
        sr: 'Example of the statistics in Treatflow: key figures for revenue, appointments, new clients and no-shows over the last 30 days compared with the previous period, appointments by weekday and revenue by service.',
        stepAria: 'Step',
        title: 'Statistics',
        steps: ['Overview', 'Appointments', 'Services'],
        range: 'Last 30 days',
        kpis: ['Revenue', 'Appointments', 'New clients', 'No-show rate'],
        compared: 'vs previous period',
        revenueChart: 'Revenue per week',
        weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        weekdayChart: 'Appointments by weekday',
        peak: 'Busiest day: Thursday',
        servicesTitle: 'Revenue by service',
        services: ['Hydrafacial', 'Microneedling', 'Laser hair removal', 'Lash lift'],
    },
    tr: {
        sr: "Treatflow'daki istatistiklere örnek: son 30 günün ciro, randevu, yeni müşteri ve gelmeyen müşteri oranı önceki dönemle karşılaştırmalı olarak; haftanın gününe göre randevular ve hizmete göre ciro.",
        stepAria: 'Adım',
        title: 'İstatistikler',
        steps: ['Genel bakış', 'Randevular', 'Hizmetler'],
        range: 'Son 30 gün',
        kpis: ['Ciro', 'Randevu', 'Yeni müşteri', 'Gelmeme oranı'],
        compared: 'önceki döneme göre',
        revenueChart: 'Haftalık ciro',
        weekdays: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'],
        weekdayChart: 'Güne göre randevular',
        peak: 'En yoğun gün: Perşembe',
        servicesTitle: 'Hizmete göre ciro',
        services: ['Hydrafacial', 'Microneedling', 'Lazer epilasyon', 'Kirpik lifting'],
    },
    nl: {
        sr: 'Voorbeeld van de statistieken in Treatflow: kerncijfers voor omzet, afspraken, nieuwe klanten en no-shows van de laatste 30 dagen vergeleken met de vorige periode, afspraken per weekdag en omzet per behandeling.',
        stepAria: 'Stap',
        title: 'Statistieken',
        steps: ['Overzicht', 'Afspraken', 'Behandelingen'],
        range: 'Laatste 30 dagen',
        kpis: ['Omzet', 'Afspraken', 'Nieuwe klanten', 'No-shows'],
        compared: 't.o.v. vorige periode',
        revenueChart: 'Omzet per week',
        weekdays: ['ma', 'di', 'wo', 'do', 'vr', 'za'],
        weekdayChart: 'Afspraken per weekdag',
        peak: 'Drukste dag: donderdag',
        servicesTitle: 'Omzet per behandeling',
        services: ['Hydrafacial', 'Microneedling', 'Laserontharing', 'Lashlift'],
    },
    it: {
        sr: 'Esempio delle statistiche in Treatflow: dati su incasso, appuntamenti, nuovi clienti e mancate presentazioni degli ultimi 30 giorni rispetto al periodo precedente, appuntamenti per giorno della settimana e incasso per trattamento.',
        stepAria: 'Passaggio',
        title: 'Statistiche',
        steps: ['Panoramica', 'Appuntamenti', 'Trattamenti'],
        range: 'Ultimi 30 giorni',
        kpis: ['Incasso', 'Appuntamenti', 'Nuovi clienti', 'No-show'],
        compared: 'sul periodo precedente',
        revenueChart: 'Incasso per settimana',
        weekdays: ['lun', 'mar', 'mer', 'gio', 'ven', 'sab'],
        weekdayChart: 'Appuntamenti per giorno',
        peak: 'Giorno più pieno: giovedì',
        servicesTitle: 'Incasso per trattamento',
        services: ['Hydrafacial', 'Microneedling', 'Epilazione laser', 'Laminazione ciglia'],
    },
    pl: {
        sr: 'Przykład statystyk w Treatflow: przychód, wizyty, nowi klienci i nieodbyte wizyty z ostatnich 30 dni w porównaniu z poprzednim okresem, wizyty według dni tygodnia i przychód według usług.',
        stepAria: 'Krok',
        title: 'Statystyki',
        steps: ['Przegląd', 'Wizyty', 'Usługi'],
        range: 'Ostatnie 30 dni',
        kpis: ['Przychód', 'Wizyty', 'Nowi klienci', 'Nieobecności'],
        compared: 'do poprzedniego okresu',
        revenueChart: 'Przychód tygodniowo',
        weekdays: ['pon.', 'wt.', 'śr.', 'czw.', 'pt.', 'sob.'],
        weekdayChart: 'Wizyty według dni tygodnia',
        peak: 'Najwięcej wizyt: czwartek',
        servicesTitle: 'Przychód według usług',
        services: ['Hydrafacial', 'Mikronakłuwanie', 'Depilacja laserowa', 'Lifting rzęs'],
    },
    es: {
        sr: 'Ejemplo de las estadísticas de Treatflow: ingresos, citas, clientes nuevos y ausencias de los últimos 30 días comparados con el periodo anterior, citas por día de la semana e ingresos por servicio.',
        stepAria: 'Paso',
        title: 'Estadísticas',
        steps: ['Resumen', 'Citas', 'Servicios'],
        range: 'Últimos 30 días',
        kpis: ['Ingresos', 'Citas', 'Clientes nuevos', 'Ausencias'],
        compared: 'frente al periodo anterior',
        revenueChart: 'Ingresos por semana',
        weekdays: ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb'],
        weekdayChart: 'Citas por día de la semana',
        peak: 'Día con más citas: jueves',
        servicesTitle: 'Ingresos por servicio',
        services: ['Hydrafacial', 'Microneedling', 'Depilación láser', 'Lifting de pestañas'],
    },
    fr: {
        sr: 'Exemple des statistiques de Treatflow : chiffre d’affaires, rendez-vous, nouveaux clients et absences des 30 derniers jours comparés à la période précédente, rendez-vous par jour de la semaine et chiffre d’affaires par prestation.',
        stepAria: 'Étape',
        title: 'Statistiques',
        steps: ['Vue d’ensemble', 'Rendez-vous', 'Prestations'],
        range: '30 derniers jours',
        kpis: ['Chiffre d’affaires', 'Rendez-vous', 'Nouveaux clients', 'Absences'],
        compared: 'vs période précédente',
        revenueChart: 'Chiffre d’affaires par semaine',
        weekdays: ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'],
        weekdayChart: 'Rendez-vous par jour',
        peak: 'Jour le plus chargé : jeudi',
        servicesTitle: 'Chiffre d’affaires par prestation',
        services: ['Hydrafacial', 'Microneedling', 'Épilation laser', 'Rehaussement de cils'],
    },
};

/** Hero-Szene der Statistik-Seite: Kennzahlen, Termine nach Wochentag, Umsatz nach Leistung. */
export default function StatisticsDemo({ market }: FeatureDemoProps) {
    const t = pickLabels(LABELS, market);
    const { ref, step, cycle, playing, goTo } = useDemoSteps(DURATIONS);

    const locale = LOCALES[market] ?? 'en-GB';
    const isTr = market === 'tr';
    const money = new Intl.NumberFormat(locale, { style: 'currency', currency: isTr ? 'TRY' : 'EUR', maximumFractionDigits: 0 });
    const percent = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 });
    const total = isTr ? 286400 : 8420;

    const kpiValues = [money.format(total), '164', '23', percent.format(0.024)];
    const kpiTrends = [percent.format(0.12), percent.format(0.08), percent.format(0.15), null];

    return (
        <div ref={ref} className="relative mx-auto w-full max-w-[34rem] pb-4 pt-10 sm:pt-12">
            <p className="sr-only">{t.sr}</p>
            <DemoGlow />

            <div className="relative" aria-hidden="true">
                <DemoWindow
                    title={t.title}
                    subtitle={t.steps[step]}
                    status={
                        <>
                            <CalendarDays className="h-3.5 w-3.5 text-indigo-500" />
                            {t.range}
                        </>
                    }
                >
                    <div className="bg-gray-50/60 p-3 sm:p-4">
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                            {t.kpis.map((label, index) => (
                                <div key={label} className="min-w-0 rounded-lg border border-gray-200 bg-white px-2.5 py-2">
                                    <span className="block truncate text-[10px] text-gray-500">{label}</span>
                                    <span className="block whitespace-nowrap text-sm font-bold tabular-nums text-gray-900">{kpiValues[index]}</span>
                                    {kpiTrends[index] ? (
                                        <span className="flex items-center gap-0.5 text-[10px] font-medium tabular-nums text-emerald-600">
                                            <TrendingUp className="h-3 w-3" />+{kpiTrends[index]}
                                        </span>
                                    ) : (
                                        <span className="block text-[10px] text-gray-400">–</span>
                                    )}
                                </div>
                            ))}
                        </div>
                        <p className="mt-1.5 text-right text-[9px] text-gray-400">{t.compared}</p>

                        <div key={`${cycle}-${step}`} className="tf-ui-line-in mt-2 flex h-44 flex-col rounded-lg border border-gray-200 bg-white p-3">
                            {step === 0 && (
                                <>
                                    <p className="text-xs font-semibold text-gray-900">{t.revenueChart}</p>
                                    <div className="mt-2 flex min-h-0 flex-1 items-end gap-1.5 sm:gap-2">
                                        {REVENUE_BARS.map((value, index) => (
                                            <span key={index} className="flex h-full flex-1 items-end">
                                                <span
                                                    className="tf-ui-bar block w-full rounded-t-md bg-gradient-to-t from-indigo-600 to-sky-400"
                                                    style={{ height: `${value}%`, animationDelay: `${index * 70}ms` }}
                                                />
                                            </span>
                                        ))}
                                    </div>
                                </>
                            )}

                            {step === 1 && (
                                <>
                                    <p className="text-xs font-semibold text-gray-900">{t.weekdayChart}</p>
                                    <div className="mt-2 flex min-h-0 flex-1 items-end gap-2 sm:gap-3">
                                        {WEEKDAY_BARS.map((value, index) => (
                                            <span key={index} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                                                <span className="flex w-full flex-1 items-end">
                                                    <span
                                                        className={`tf-ui-bar block w-full rounded-t-md ${index === PEAK_DAY ? 'bg-gradient-to-t from-indigo-600 to-sky-400' : 'bg-indigo-100'}`}
                                                        style={{ height: `${value}%`, animationDelay: `${index * 80}ms` }}
                                                    />
                                                </span>
                                                <span className={`text-[10px] ${index === PEAK_DAY ? 'font-semibold text-indigo-700' : 'text-gray-400'}`}>{t.weekdays[index]}</span>
                                            </span>
                                        ))}
                                    </div>
                                    <p className="mt-2 text-[10px] text-gray-500">{t.peak}</p>
                                </>
                            )}

                            {step === 2 && (
                                <>
                                    <p className="text-xs font-semibold text-gray-900">{t.servicesTitle}</p>
                                    <ul className="mt-2 flex flex-1 flex-col justify-between">
                                        {t.services.map((service, index) => (
                                            <li key={service}>
                                                <span className="flex items-baseline justify-between gap-2 text-[11px]">
                                                    <span className="truncate font-medium text-gray-800">{service}</span>
                                                    <span className="flex-shrink-0 tabular-nums text-gray-500">
                                                        {money.format(Math.round(total * SERVICE_SHARES[index]))} · {percent.format(SERVICE_SHARES[index])}
                                                    </span>
                                                </span>
                                                <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-gray-100">
                                                    <span
                                                        className="tf-ui-fill block h-full rounded-full bg-gradient-to-r from-indigo-600 to-sky-400"
                                                        style={{ width: `${(SERVICE_SHARES[index] / SERVICE_SHARES[0]) * 100}%`, animationDuration: '700ms', animationDelay: `${index * 120}ms` }}
                                                    />
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            )}
                        </div>
                    </div>
                </DemoWindow>
            </div>

            <DemoStepper labels={t.steps} durations={DURATIONS} step={step} cycle={cycle} playing={playing} onSelect={goTo} stepAriaPrefix={t.stepAria} />
        </div>
    );
}
