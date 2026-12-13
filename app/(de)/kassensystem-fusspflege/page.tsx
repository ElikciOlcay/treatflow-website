import type { Metadata } from 'next';
import KasseBranchenPage, { type KasseBranchenConfig } from '@/app/components/kasse/KasseBranchenPage';

const PATH = '/kassensystem-fusspflege';
const URL = `https://www.treatflow.io${PATH}`;
const TITLE = 'Kassensystem Fußpflege: Registrierkasse & TSE-Kasse';
const DESCRIPTION =
    'Kassensystem für die Fußpflege: Registrierkassenpflicht in Österreich, TSE in Deutschland, Kassieren aus dem Termin, Produkte und mobile Termine. Ab 39 €/Monat.';

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    keywords: [
        'Kassensystem Fußpflege',
        'Registrierkasse Fußpflege',
        'Kasse Fußpflege',
        'Kassensystem mobile Fußpflege',
        'TSE Kasse Fußpflege',
    ],
    alternates: { canonical: URL },
    openGraph: { type: 'website', locale: 'de_DE', siteName: 'Treatflow', title: TITLE, description: DESCRIPTION, url: URL },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const config: KasseBranchenConfig = {
    path: PATH,
    source: 'kassensystem-fusspflege',
    breadcrumb: 'Fußpflege',
    badge: '🦶 Kasse für die Fußpflege · Österreich & Deutschland',
    h1Start: 'Kassensystem für die',
    h1Highlight: 'Fußpflege',
    intro:
        'Stammkundinnen alle paar Wochen, Cremes und Pflegeprodukte, Termine im Studio und unterwegs: Mit Treatflow kassierst du direkt aus dem Termin – mit Registrierkasse nach RKSV in Österreich und TSE in Deutschland.',
    capsuleQuestion: 'Braucht eine Fußpflege ein Kassensystem?',
    capsuleAnswer:
        'In Österreich gilt die Registrierkassenpflicht ab 15.000 € Jahresumsatz und mehr als 7.500 € Barumsatz, Kartenzahlungen vor Ort zählen mit. In Deutschland gibt es keine Kassenpflicht, eine offene Ladenkasse ist erlaubt. Wer aber elektronisch kassiert, braucht eine TSE. Treatflow erfüllt beides über Fiskaly und kostet 39 €/Monat als Zusatz zum Booking-Plan.',
    studioSatz: 'deine Fußpflege',
    alltagTitle: 'So läuft die Kasse in der Fußpflege',
    alltagIntro: 'Typische Situationen – und wie Treatflow sie löst.',
    alltag: [
        {
            title: 'Stammkundinnen alle 4–6 Wochen',
            text: 'Leistung und Preis kommen aus dem Termin. Du kassierst mit wenigen Klicks und musst nichts doppelt eintippen.',
        },
        {
            title: 'Cremes und Pflegeprodukte',
            text: 'Produkte kommen mit der Behandlung auf denselben Beleg. Der Verkauf hängt an der Kundin.',
        },
        {
            title: 'Hausbesuche und mobile Termine',
            text: 'Treatflow läuft im Browser auf Tablet und Smartphone. In Österreich darfst du bei Umsätzen außer Haus laut USP unter Bedingungen später erfassen: Beleg vor Ort, Durchschrift behalten, nach der Rückkehr erfassen.',
        },
        {
            title: 'Verschiedene Steuersätze',
            text: 'Je nach Leistung und Land können unterschiedliche Steuersätze gelten. Jede Position hat ihren Steuersatz, der Beleg weist sie getrennt aus.',
        },
        {
            title: 'Gutscheine',
            text: 'Gutscheine an der Kasse verkaufen und einlösen. Verkauf und Einlösung bleiben getrennt nachvollziehbar.',
        },
        {
            title: 'Tagesabschluss',
            text: 'Bar, Karte über SumUp und Gutschein siehst du getrennt. Der Export geht an die Steuerberatung.',
        },
    ],
    faqs: [
        {
            question: 'Brauche ich für meine Fußpflege in Österreich eine Registrierkasse?',
            answer: 'Ja, wenn der Jahresumsatz je Betrieb über 15.000 € und der Barumsatz über 7.500 € liegt. Kartenzahlungen vor Ort zählen als Barumsatz. Einen Beleg brauchst du schon ab der ersten Barzahlung.',
        },
        {
            question: 'Brauche ich in Deutschland ein Kassensystem für die Fußpflege?',
            answer: 'Eine Pflicht zur elektronischen Kasse gibt es in Deutschland nicht, eine offene Ladenkasse ist erlaubt. Wenn du elektronisch kassierst, muss das System eine zertifizierte TSE haben und beim Finanzamt gemeldet sein. Einen Beleg musst du bei jedem Verkauf ausgeben.',
        },
        {
            question: 'Funktioniert die Kasse auch bei mobiler Fußpflege?',
            answer: 'Treatflow läuft im Browser, auch auf Tablet und Smartphone. Für Kartenzahlung unterwegs kannst du ein SumUp-Solo-Terminal verbinden. Welche Regeln für deine Hausbesuche gelten, klärst du am besten mit deiner Steuerberatung.',
        },
        {
            question: 'Was kostet das Kassensystem von Treatflow?',
            answer: 'Die Kasse ist ein Zusatz zum Booking-Plan und kostet 39 €/Monat zzgl. USt. Einmalig kommen 149 € Einrichtung dazu. Es gibt keine Gebühr pro Verkauf.',
        },
        {
            question: 'Kann ich die Kasse vorher testen?',
            answer: 'Ja. Treatflow testest du 14 Tage kostenlos. Die Kasse kannst du in der App zusätzlich 7 Tage im Testmodus nutzen, ohne Einrichtungsgebühr und noch ohne Anmeldung beim Finanzamt.',
        },
    ],
    softwareLink: { href: '/fusspflege-software', label: 'Software für die Fußpflege' },
    schemaName: 'Treatflow Kassensystem für die Fußpflege',
    schemaDescription:
        'Kassensystem für Fußpflege: Registrierkasse nach RKSV (Österreich) und TSE (Deutschland) über Fiskaly, Kassieren aus dem Termin, Produkte, mobile Termine.',
};

export default function KassensystemFusspflegePage() {
    return <KasseBranchenPage config={config} />;
}
