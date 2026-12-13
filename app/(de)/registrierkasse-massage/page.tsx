import type { Metadata } from 'next';
import KasseBranchenPage, { type KasseBranchenConfig } from '@/app/components/kasse/KasseBranchenPage';

const PATH = '/registrierkasse-massage';
const URL = `https://www.treatflow.io${PATH}`;
const TITLE = 'Registrierkasse Masseur & Heilmasseur: RKSV-Kasse';
const DESCRIPTION =
    'Registrierkasse für Masseure und Heilmasseure: Ab wann die Pflicht gilt, was bei steuerfreien Heilmassagen gilt und wie du aus dem Termin kassierst. RKSV und TSE.';

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    keywords: [
        'Registrierkasse Masseur',
        'Registrierkasse Heilmasseur',
        'Kassensystem Massage',
        'Kassensystem Masseur',
        'Registrierkasse Massage',
        'Kasse Massagepraxis',
    ],
    alternates: { canonical: URL },
    openGraph: { type: 'website', locale: 'de_AT', siteName: 'Treatflow', title: TITLE, description: DESCRIPTION, url: URL },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const config: KasseBranchenConfig = {
    path: PATH,
    source: 'registrierkasse-massage',
    breadcrumb: 'Massage',
    badge: '💆 Kasse für Massage & Heilmassage · Österreich & Deutschland',
    h1Start: 'Registrierkasse für',
    h1Highlight: 'Masseure und Heilmasseure',
    intro:
        'Massage in der Praxis, im Gesundheitszentrum oder beim Hausbesuch: Mit Treatflow kassierst du direkt aus dem Termin und gibst den Beleg so aus, wie er sein muss – RKSV-konform in Österreich, mit TSE in Deutschland.',
    capsuleQuestion: 'Brauchen Masseure und Heilmasseure eine Registrierkasse?',
    capsuleAnswer:
        'In Österreich gilt die Registrierkassenpflicht für gewerbliche und selbstständige Tätigkeiten gleich: ab 15.000 € Jahresumsatz je Betrieb und mehr als 7.500 € Barumsatz. Kartenzahlungen vor Ort zählen als Barumsatz. Die Umsatzsteuerbefreiung von Heilmassagen ändert an diesen Grenzen nichts. Treatflow erfüllt die RKSV über Fiskaly und kostet 39 €/Monat als Zusatz zum Booking-Plan.',
    studioSatz: 'deine Massagepraxis',
    alltagTitle: 'So läuft die Kasse in der Massagepraxis',
    alltagIntro: 'Typische Situationen – und wie Treatflow sie löst.',
    alltag: [
        {
            title: 'Heilmassage und Wellnessmassage',
            text: 'Heilmassagen können umsatzsteuerfrei sein, Wellnessmassagen und Produkte nicht. Die Kasse führt die Beträge nach Steuersätzen getrennt auf dem Beleg.',
        },
        {
            title: 'Mehrere Standorte',
            text: 'Du arbeitest in der eigenen Praxis und in einem Gesundheitszentrum? Leistungen lassen sich über Kategorien nach Standort ordnen. Kasse und Termine bleiben in einem System.',
        },
        {
            title: 'Hausbesuche',
            text: 'Laut USP darfst du bei Umsätzen außer Haus unter Bedingungen später erfassen: Die Kundin bekommt vor Ort einen Beleg, du behältst eine Durchschrift und erfasst nach der Rückkehr ohne unnötigen Aufschub.',
        },
        {
            title: 'Gutscheine verschenken',
            text: 'Massage-Gutscheine sind ein Klassiker. Verkauf und Einlösung bleiben in der Kasse getrennt nachvollziehbar.',
        },
        {
            title: 'Karte oder bar',
            text: 'Kartenzahlung über ein verbundenes SumUp-Solo-Terminal, ohne den Betrag zweimal einzutippen. Bar, Karte und Gutschein sind getrennt im Tagesabschluss.',
        },
        {
            title: 'Belege für die Kundin',
            text: 'Den Beleg gibst du als PDF, per E-Mail oder über den Bondrucker aus. Er hängt an der Kundin und am Termin.',
        },
    ],
    branchenHinweis: {
        title: 'Steuerfrei heißt nicht kassenfrei',
        text: 'Heilmasseurinnen und Heilmasseure in Österreich sind bei Heilmassagen unecht von der Umsatzsteuer befreit. Für die Registrierkassenpflicht zählen aber der Jahresumsatz und der Barumsatz. Wie deine Umsätze genau einzuordnen sind, klärst du mit deiner Steuerberatung.',
    },
    faqs: [
        {
            question: 'Brauche ich als Masseur in Österreich eine Registrierkasse?',
            answer: 'Ja, wenn dein Jahresumsatz je Betrieb über 15.000 € und dein Barumsatz über 7.500 € liegt. Beide Grenzen müssen überschritten sein. Einen Beleg brauchst du schon ab der ersten Barzahlung.',
        },
        {
            question: 'Gilt die Registrierkassenpflicht auch für Heilmasseure?',
            answer: 'Die Pflicht gilt laut USP für Betriebe mit Gewerbe und mit selbstständiger Tätigkeit. Dass Heilmassagen umsatzsteuerfrei sein können, ändert an den Umsatzgrenzen nichts. Grenzfälle klärst du mit deiner Steuerberatung.',
        },
        {
            question: 'Zählen Kartenzahlungen als Barumsatz?',
            answer: 'Ja. Zahlungen mit Bankomat- oder Kreditkarte vor Ort zählen in Österreich als Barumsatz, ebenso eingelöste eigene Gutscheine. Überweisungen, PayPal und Online-Zahlungen zählen nicht.',
        },
        {
            question: 'Kann ich steuerfreie und steuerpflichtige Leistungen auf einem Beleg haben?',
            answer: 'Ja. Jede Position hat ihren Steuersatz, und der Beleg weist die Beträge nach Steuersätzen getrennt aus, wie es die RKSV verlangt.',
        },
        {
            question: 'Was kostet die Registrierkasse von Treatflow?',
            answer: 'Die Kasse ist ein Zusatz zum Booking-Plan und kostet 39 €/Monat zzgl. USt. Einmalig kommen 149 € Einrichtung dazu. Es gibt keine Gebühr pro Verkauf.',
        },
        {
            question: 'Kann ich die Kasse vorher testen?',
            answer: 'Ja. Treatflow testest du 14 Tage kostenlos. Die Kasse kannst du in der App zusätzlich 7 Tage im Testmodus nutzen, ohne Einrichtungsgebühr und noch ohne Anmeldung beim Finanzamt.',
        },
    ],
    softwareLink: { href: '/massage-software', label: 'Software für Massagepraxen' },
    schemaName: 'Treatflow Registrierkasse für Masseure und Heilmasseure',
    schemaDescription:
        'Registrierkasse für Massagepraxen: RKSV (Österreich) und TSE (Deutschland) über Fiskaly, Kassieren aus dem Termin, getrennte Steuersätze, Gutscheine, SumUp.',
};

export default function RegistrierkasseMassagePage() {
    return <KasseBranchenPage config={config} />;
}
