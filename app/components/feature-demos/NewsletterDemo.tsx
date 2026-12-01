'use client';

import { BarChart3, CalendarClock, Check, MousePointerClick, Users } from 'lucide-react';
import { DemoGlow, DemoStepper, DemoWindow, pickLabels, useDemoSteps, type DemoLabels, type FeatureDemoProps } from './shared';

/** Vorlage → Empfänger → Auswertung (≈ 11 s) */
const DURATIONS = [3400, 3600, 4000] as const;

/** Farben der Vorlagen-Kacheln (erste = gewählt, passend zur Vorschau links) */
const TEMPLATE_TONES = ['bg-[#2f4f43]', 'bg-rose-300', 'bg-amber-300', 'bg-sky-300'] as const;
const GROUP_COUNTS = [412, 38, 96] as const;
const SELECTED_GROUP = 2;

type Triple<T> = [T, T, T];

type Labels = {
    sr: string;
    stepAria: string;
    steps: Triple<string>;
    /** Vorschau der E-Mail */
    kicker: string;
    mailTitle: string;
    mailText: string;
    mailOffer: string;
    code: string;
    mailButton: string;
    unsubscribe: string;
    /** Schritt 1 */
    templatesTitle: string;
    templates: [string, string, string, string];
    brand: string;
    /** Schritt 2 */
    recipientsTitle: string;
    groups: Triple<string>;
    schedule: string;
    /** Schritt 3 */
    statsTitle: string;
    stats: [[string, string], [string, string], [string, string], [string, string]];
    sent: string;
};

const LABELS: DemoLabels<Labels> = {
    de: {
        sr: 'Beispiel für einen Newsletter mit Treatflow: Studio Aurora wählt eine Weihnachtsvorlage mit Rabattcode, sendet sie geplant an alle, die lange nicht da waren, und sieht danach Öffnungen, Klicks, Buchungen und Umsatz.',
        stepAria: 'Schritt',
        steps: ['Vorlage', 'Empfänger', 'Auswertung'],
        kicker: 'Weihnachten',
        mailTitle: 'Frohe Weihnachten!',
        mailText: 'Hallo Laura, als Dankeschön haben wir ein Geschenk für dich.',
        mailOffer: 'auf deinen nächsten Termin',
        code: 'XMAS20',
        mailButton: 'Termin buchen',
        unsubscribe: 'Abbestellen',
        templatesTitle: 'Über 30 Vorlagen',
        templates: ['Weihnachten', 'Valentinstag', 'Angebot', 'Neuigkeiten'],
        brand: 'Logo und Farben übernommen',
        recipientsTitle: 'Empfänger',
        groups: ['Alle mit Einwilligung', 'Neukunden', 'Lange nicht da'],
        schedule: 'Geplant: Fr., 10:00',
        statsTitle: 'Auswertung',
        stats: [['Geöffnet', '68 %'], ['Geklickt', '24 %'], ['Buchungen', '14'], ['Umsatz', '1.260 €']],
        sent: '96 gesendet',
    },
    en: {
        sr: 'Example of a newsletter in Treatflow: Studio Aurora picks a Christmas template with a discount code, schedules it for everyone who has not visited in a while, and then sees opens, clicks, bookings and revenue.',
        stepAria: 'Step',
        steps: ['Template', 'Recipients', 'Results'],
        kicker: 'Christmas',
        mailTitle: 'Merry Christmas!',
        mailText: 'Hi Emma, as a thank-you we have a gift for you.',
        mailOffer: 'off your next appointment',
        code: 'XMAS20',
        mailButton: 'Book now',
        unsubscribe: 'Unsubscribe',
        templatesTitle: '30+ templates',
        templates: ['Christmas', "Valentine's Day", 'Offer', 'News'],
        brand: 'Your logo and colours applied',
        recipientsTitle: 'Recipients',
        groups: ['Everyone with consent', 'New clients', 'Not seen for a while'],
        schedule: 'Scheduled: Fri, 10:00',
        statsTitle: 'Results',
        stats: [['Opened', '68%'], ['Clicked', '24%'], ['Bookings', '14'], ['Revenue', '€1,260']],
        sent: '96 sent',
    },
    tr: {
        sr: "Treatflow ile bülten örneği: Studio Aurora indirim kodlu bir yılbaşı şablonu seçer, uzun süredir gelmeyenlere planlı olarak gönderir ve ardından açılma, tıklama, randevu ve ciro rakamlarını görür.",
        stepAria: 'Adım',
        steps: ['Şablon', 'Alıcılar', 'Sonuçlar'],
        kicker: 'Yılbaşı',
        mailTitle: 'Mutlu yıllar!',
        mailText: 'Merhaba Elif, teşekkür olarak size küçük bir hediyemiz var.',
        mailOffer: 'bir sonraki randevunuzda',
        code: 'YENIYIL20',
        mailButton: 'Randevu al',
        unsubscribe: 'Abonelikten çık',
        templatesTitle: "30'dan fazla şablon",
        templates: ['Yılbaşı', 'Sevgililer Günü', 'Kampanya', 'Haberler'],
        brand: 'Logonuz ve renkleriniz hazır',
        recipientsTitle: 'Alıcılar',
        groups: ['İzin veren herkes', 'Yeni müşteriler', 'Uzun süredir gelmeyenler'],
        schedule: 'Planlandı: Cum, 10:00',
        statsTitle: 'Sonuçlar',
        stats: [['Açılma', '%68'], ['Tıklama', '%24'], ['Randevu', '14'], ['Ciro', '1.260 €']],
        sent: '96 gönderildi',
    },
    nl: {
        sr: 'Voorbeeld van een nieuwsbrief in Treatflow: Studio Aurora kiest een kerstsjabloon met kortingscode, plant de verzending naar iedereen die al een tijd niet is geweest en ziet daarna opens, klikken, boekingen en omzet.',
        stepAria: 'Stap',
        steps: ['Sjabloon', 'Ontvangers', 'Resultaten'],
        kicker: 'Kerst',
        mailTitle: 'Fijne kerstdagen!',
        mailText: 'Hoi Sanne, als bedankje hebben we een cadeautje voor je.',
        mailOffer: 'op je volgende afspraak',
        code: 'KERST20',
        mailButton: 'Nu boeken',
        unsubscribe: 'Uitschrijven',
        templatesTitle: 'Meer dan 30 sjablonen',
        templates: ['Kerst', 'Valentijnsdag', 'Aanbieding', 'Nieuws'],
        brand: 'Je logo en kleuren staan klaar',
        recipientsTitle: 'Ontvangers',
        groups: ['Iedereen met toestemming', 'Nieuwe klanten', 'Lang niet geweest'],
        schedule: 'Gepland: vr 10:00',
        statsTitle: 'Resultaten',
        stats: [['Geopend', '68%'], ['Geklikt', '24%'], ['Boekingen', '14'], ['Omzet', '€ 1.260']],
        sent: '96 verstuurd',
    },
    it: {
        sr: 'Esempio di newsletter con Treatflow: Studio Aurora sceglie un modello natalizio con codice sconto, programma l’invio a chi non viene da tempo e poi vede aperture, clic, prenotazioni e incasso.',
        stepAria: 'Passaggio',
        steps: ['Modello', 'Destinatari', 'Risultati'],
        kicker: 'Natale',
        mailTitle: 'Buon Natale!',
        mailText: 'Ciao Giulia, per ringraziarti abbiamo un regalo per te.',
        mailOffer: 'sul tuo prossimo appuntamento',
        code: 'NATALE20',
        mailButton: 'Prenota ora',
        unsubscribe: 'Annulla iscrizione',
        templatesTitle: 'Oltre 30 modelli',
        templates: ['Natale', 'San Valentino', 'Offerta', 'Novità'],
        brand: 'Logo e colori già impostati',
        recipientsTitle: 'Destinatari',
        groups: ['Tutti con consenso', 'Nuovi clienti', 'Assenti da tempo'],
        schedule: 'Programmata: ven 10:00',
        statsTitle: 'Risultati',
        stats: [['Aperture', '68%'], ['Clic', '24%'], ['Prenotazioni', '14'], ['Incasso', '1.260 €']],
        sent: '96 inviate',
    },
    pl: {
        sr: 'Przykład newslettera w Treatflow: Studio Aurora wybiera świąteczny szablon z kodem rabatowym, planuje wysyłkę do osób, których dawno nie było, a potem widzi otwarcia, kliknięcia, rezerwacje i przychód.',
        stepAria: 'Krok',
        steps: ['Szablon', 'Odbiorcy', 'Wyniki'],
        kicker: 'Święta',
        mailTitle: 'Wesołych Świąt!',
        mailText: 'Dzień dobry Pani Anno, w podziękowaniu mamy dla Pani prezent.',
        mailOffer: 'na następną wizytę',
        code: 'SWIETA20',
        mailButton: 'Zarezerwuj wizytę',
        unsubscribe: 'Wypisz się',
        templatesTitle: 'Ponad 30 szablonów',
        templates: ['Święta', 'Walentynki', 'Oferta', 'Nowości'],
        brand: 'Logo i kolory już ustawione',
        recipientsTitle: 'Odbiorcy',
        groups: ['Wszyscy ze zgodą', 'Nowi klienci', 'Dawno nieobecni'],
        schedule: 'Zaplanowano: pt. 10:00',
        statsTitle: 'Wyniki',
        stats: [['Otwarcia', '68%'], ['Kliknięcia', '24%'], ['Rezerwacje', '14'], ['Przychód', '1260 €']],
        sent: 'Wysłano: 96',
    },
    es: {
        sr: 'Ejemplo de newsletter con Treatflow: Studio Aurora elige una plantilla de Navidad con código de descuento, programa el envío a quienes llevan tiempo sin venir y después ve aperturas, clics, reservas e ingresos.',
        stepAria: 'Paso',
        steps: ['Plantilla', 'Destinatarios', 'Resultados'],
        kicker: 'Navidad',
        mailTitle: '¡Feliz Navidad!',
        mailText: 'Hola, Lucía: como agradecimiento tenemos un regalo para ti.',
        mailOffer: 'en tu próxima cita',
        code: 'NAVIDAD20',
        mailButton: 'Reservar cita',
        unsubscribe: 'Darse de baja',
        templatesTitle: 'Más de 30 plantillas',
        templates: ['Navidad', 'San Valentín', 'Oferta', 'Novedades'],
        brand: 'Tu logo y tus colores, ya aplicados',
        recipientsTitle: 'Destinatarios',
        groups: ['Todos con consentimiento', 'Clientes nuevos', 'Hace tiempo que no vienen'],
        schedule: 'Programada: vie 10:00',
        statsTitle: 'Resultados',
        stats: [['Aperturas', '68 %'], ['Clics', '24 %'], ['Reservas', '14'], ['Ingresos', '1.260 €']],
        sent: '96 enviados',
    },
    fr: {
        sr: 'Exemple de newsletter avec Treatflow : Studio Aurora choisit un modèle de Noël avec code de réduction, programme l’envoi aux clients qui ne sont pas venus depuis longtemps, puis consulte les ouvertures, les clics, les réservations et le chiffre d’affaires.',
        stepAria: 'Étape',
        steps: ['Modèle', 'Destinataires', 'Résultats'],
        kicker: 'Noël',
        mailTitle: 'Joyeux Noël !',
        mailText: 'Bonjour Camille, pour vous remercier, nous avons un cadeau pour vous.',
        mailOffer: 'sur votre prochain rendez-vous',
        code: 'NOEL20',
        mailButton: 'Réserver',
        unsubscribe: 'Se désabonner',
        templatesTitle: 'Plus de 30 modèles',
        templates: ['Noël', 'Saint-Valentin', 'Offre', 'Actualités'],
        brand: 'Votre logo et vos couleurs déjà en place',
        recipientsTitle: 'Destinataires',
        groups: ['Tous avec consentement', 'Nouveaux clients', 'Absents depuis longtemps'],
        schedule: 'Programmé : ven. 10:00',
        statsTitle: 'Résultats',
        stats: [['Ouvertures', '68 %'], ['Clics', '24 %'], ['Réservations', '14'], ['Chiffre d’affaires', '1 260 €']],
        sent: '96 envoyés',
    },
};

const STAT_ICONS = [BarChart3, MousePointerClick, CalendarClock, BarChart3] as const;

/** Hero-Szene der Newsletter-Seite: links die E-Mail, rechts der jeweilige Schritt in Treatflow. */
export default function NewsletterDemo({ market }: FeatureDemoProps) {
    const t = pickLabels(LABELS, market);
    const { ref, step, cycle, playing, goTo } = useDemoSteps(DURATIONS);

    return (
        <div ref={ref} className="relative mx-auto w-full max-w-[34rem] pb-4 pt-10 sm:pt-12">
            <p className="sr-only">{t.sr}</p>
            <DemoGlow />

            <div className="relative" aria-hidden="true">
                <DemoWindow
                    title={market === 'nl' ? 'Nieuwsbrief' : market === 'tr' ? 'E-bülten' : 'Newsletter'}
                    subtitle={t.steps[step]}
                    status={
                        <>
                            <span className="h-2 w-2 rounded-full bg-emerald-500" />
                            Studio Aurora
                        </>
                    }
                >
                    <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-3 bg-gray-50/60 p-3 sm:gap-4 sm:p-4">
                        {/* E-Mail-Vorschau */}
                        <div className="rounded-xl border border-gray-200 bg-[#f4efe8] p-2 sm:p-2.5">
                            <span className="mx-auto mb-2 flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-fuchsia-300 to-indigo-400 text-[8px] font-bold text-white">
                                SA
                            </span>
                            <div className="overflow-hidden rounded-lg bg-white">
                                <div className="bg-[#2f4f43] px-2 py-3.5 text-center text-white sm:py-4">
                                    <p className="text-[8px] uppercase tracking-[0.18em] opacity-80">{t.kicker}</p>
                                    <p className="mt-1 font-serif text-sm leading-tight sm:text-base">{t.mailTitle}</p>
                                </div>
                                <div className="px-2 py-2.5 text-center sm:px-3">
                                    <p className="text-[10px] leading-snug text-gray-600">{t.mailText}</p>
                                    <div className="mt-2 rounded-md bg-gray-100 px-1.5 py-2">
                                        <p className="font-serif text-base leading-none text-[#2f4f43]">-20 %</p>
                                        <p className="mt-1 text-[9px] leading-tight text-gray-500">{t.mailOffer}</p>
                                        <p className="mt-1 text-[9px] font-semibold tracking-[0.16em] text-gray-900">{t.code}</p>
                                    </div>
                                    <span className="mt-2.5 inline-block rounded bg-[#2f4f43] px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-wide text-white">
                                        {t.mailButton}
                                    </span>
                                </div>
                            </div>
                            <p className="mt-2 text-center text-[8px] text-gray-500">
                                Studio Aurora · <span className="underline">{t.unsubscribe}</span>
                            </p>
                        </div>

                        {/* Schritt in Treatflow */}
                        <div key={`${cycle}-${step}`} className="tf-ui-line-in flex min-w-0 flex-col">
                            {step === 0 && (
                                <>
                                    <p className="text-xs font-semibold text-gray-900">{t.templatesTitle}</p>
                                    <div className="mt-2 grid grid-cols-2 gap-2">
                                        {t.templates.map((name, index) => (
                                            <div
                                                key={name}
                                                className={`rounded-lg border bg-white p-1.5 ${index === 0 ? 'border-indigo-400 ring-2 ring-indigo-100' : 'border-gray-200'}`}
                                            >
                                                <span className={`block h-9 rounded ${TEMPLATE_TONES[index]} sm:h-10`} />
                                                <span className="mt-1.5 block h-1 w-3/4 rounded-full bg-gray-200" />
                                                <span className="mt-1 block truncate text-[10px] font-medium text-gray-700">{name}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <p className="mt-auto flex items-center gap-1.5 pt-3 text-[10px] leading-tight text-gray-500">
                                        <Check className="h-3.5 w-3.5 flex-shrink-0 text-emerald-500" strokeWidth={3} />
                                        {t.brand}
                                    </p>
                                </>
                            )}

                            {step === 1 && (
                                <>
                                    <p className="flex items-center gap-1.5 text-xs font-semibold text-gray-900">
                                        <Users className="h-3.5 w-3.5 text-indigo-500" />
                                        {t.recipientsTitle}
                                    </p>
                                    <ul className="mt-2 space-y-2">
                                        {t.groups.map((group, index) => {
                                            const selected = index === SELECTED_GROUP;
                                            return (
                                                <li
                                                    key={group}
                                                    className={`flex items-center gap-2 rounded-lg border px-2 py-2 ${selected ? 'border-indigo-300 bg-indigo-50/70' : 'border-gray-200 bg-white'}`}
                                                >
                                                    <span
                                                        className={`flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full border ${selected ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-gray-300'}`}
                                                    >
                                                        {selected && <Check className="h-2.5 w-2.5" strokeWidth={4} />}
                                                    </span>
                                                    <span className="min-w-0 flex-1 text-[11px] font-medium leading-tight text-gray-800">{group}</span>
                                                    <span className="flex-shrink-0 text-[10px] tabular-nums text-gray-400">{GROUP_COUNTS[index]}</span>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                    <p className="mt-auto flex items-center gap-1.5 pt-3 text-[10px] leading-tight text-gray-500">
                                        <CalendarClock className="h-3.5 w-3.5 flex-shrink-0 text-indigo-500" />
                                        {t.schedule}
                                    </p>
                                </>
                            )}

                            {step === 2 && (
                                <>
                                    <p className="flex items-center gap-1.5 text-xs font-semibold text-gray-900">
                                        <BarChart3 className="h-3.5 w-3.5 text-indigo-500" />
                                        {t.statsTitle}
                                    </p>
                                    <div className="mt-2 grid grid-cols-2 gap-2">
                                        {t.stats.map(([label, value], index) => {
                                            const Icon = STAT_ICONS[index];
                                            return (
                                                <div
                                                    key={label}
                                                    className="tf-ui-pop rounded-lg border border-gray-200 bg-white px-2 py-2"
                                                    style={{ animationDelay: `${200 + index * 180}ms` }}
                                                >
                                                    <Icon className={`h-3.5 w-3.5 ${index > 1 ? 'text-emerald-500' : 'text-indigo-500'}`} />
                                                    <span className="mt-1 block whitespace-nowrap text-sm font-bold tabular-nums text-gray-900 sm:text-base">{value}</span>
                                                    <span className="block truncate text-[10px] text-gray-500">{label}</span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                    <p className="mt-auto flex items-center gap-1.5 pt-3 text-[10px] leading-tight text-gray-500">
                                        <Check className="h-3.5 w-3.5 flex-shrink-0 text-emerald-500" strokeWidth={3} />
                                        {t.sent}
                                    </p>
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
