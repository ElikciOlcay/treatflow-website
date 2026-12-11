import type { Metadata } from 'next';
import KasseBranchenPage, { type KasseBranchenConfig } from '@/app/components/kasse/KasseBranchenPage';

const PATH = '/registrierkasse-nagelstudio';
const URL = `https://www.treatflow.io${PATH}`;
const TITLE = 'Registrierkasse Nagelstudio: RKSV- & TSE-Kasse ab 39 €';
const DESCRIPTION =
    'Registrierkasse fürs Nagelstudio: Ab wann die Pflicht gilt, warum Kartenzahlung mitzählt und wie du direkt aus dem Termin kassierst. RKSV (AT) und TSE (DE).';

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    keywords: [
        'Registrierkasse Nagelstudio',
        'Kassensystem Nagelstudio',
        'Registrierkassenpflicht Nagelstudio',
        'Kasse Nagelstudio',
        'RKSV Nagelstudio',
        'TSE Kasse Nagelstudio',
    ],
    alternates: { canonical: URL },
    openGraph: { type: 'website', locale: 'de_AT', siteName: 'Treatflow', title: TITLE, description: DESCRIPTION, url: URL },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const config: KasseBranchenConfig = {
    path: PATH,
    source: 'registrierkasse-nagelstudio',
    breadcrumb: 'Nagelstudio',
    badge: '💅 Kasse fürs Nagelstudio · Österreich & Deutschland',
    h1Start: 'Registrierkasse fürs',
    h1Highlight: 'Nagelstudio',
    intro:
        'Viele kleine Beträge, fast alles mit Karte, dazu Pflegeöl und Gutscheine. Mit Treatflow kassierst du direkt aus dem Termin – RKSV-konform in Österreich, mit TSE in Deutschland.',
    capsuleQuestion: 'Braucht ein Nagelstudio eine Registrierkasse?',
    capsuleAnswer:
        'In Österreich ja, sobald der Jahresumsatz über 15.000 € und der Barumsatz über 7.500 € liegt. Kartenzahlungen vor Ort zählen dabei als Barumsatz. Einen Beleg brauchst du schon ab der ersten Zahlung. In Deutschland gibt es keine Umsatzgrenze: Wer elektronisch kassiert, braucht eine TSE. Treatflow erfüllt beides über Fiskaly und kostet 39 €/Monat als Zusatz zum Booking-Plan.',
    studioSatz: 'dein Nagelstudio',
    alltagTitle: 'So läuft die Kasse im Nagelstudio',
    alltagIntro: 'Typische Situationen am Empfang – und wie Treatflow sie löst.',
    alltag: [
        {
            title: 'Auffüllen alle 3–4 Wochen',
            text: 'Stammkundinnen kommen oft. Die Leistung und der Preis kommen aus dem Termin, du kassierst mit zwei Klicks. Gerade diese vielen kleinen Beträge bringen dich schnell über die 7.500 € Barumsatz.',
        },
        {
            title: 'Karte statt Bargeld',
            text: 'Der Betrag geht direkt an ein verbundenes SumUp-Solo-Terminal. Kein zweites Eintippen, und der Kassenbeleg passt zur Kartenzahlung.',
        },
        {
            title: 'Nagelöl, Feile, Pflegeprodukte',
            text: 'Produkte landen mit der Behandlung auf demselben Beleg. Der Verkauf hängt an der Kundin, du siehst später, wer was gekauft hat.',
        },
        {
            title: 'Gutscheine zu Weihnachten',
            text: 'Gutscheine an der Kasse verkaufen und später einlösen. Verkauf und Einlösung bleiben getrennt nachvollziehbar.',
        },
        {
            title: 'Anzahlung bei Neumodellage',
            text: 'Die Anzahlung kann die Kundin online bei der Buchung zahlen. Den Restbetrag kassierst du am Termin vor Ort.',
        },
        {
            title: 'Mehrere Mitarbeiterinnen',
            text: 'Jeder Verkauf ist einer Mitarbeiterin zugeordnet. Der Tagesabschluss zeigt, was bar, mit Karte und per Gutschein bezahlt wurde.',
        },
    ],
    branchenHinweis: {
        title: 'Achtung: Kartenzahlung zählt mit',
        text: 'Viele Nagelstudios denken, sie haben kaum Barumsatz, weil fast alle mit Karte zahlen. In Österreich zählt die Zahlung mit Bankomat- oder Kreditkarte vor Ort aber als Barumsatz. Damit ist die Grenze von 7.500 € im Jahr oft schon nach wenigen Monaten erreicht.',
    },
    faqs: [
        {
            question: 'Ab wann braucht ein Nagelstudio in Österreich eine Registrierkasse?',
            answer: 'Wenn der Jahresumsatz je Betrieb über 15.000 € und der Barumsatz über 7.500 € liegt. Beide Grenzen müssen überschritten sein. Die Pflicht beginnt mit dem vierten Monat nach Ende des Voranmeldungszeitraums, in dem du die Grenzen zum ersten Mal überschreitest.',
        },
        {
            question: 'Zählen Kartenzahlungen als Barumsatz?',
            answer: 'Ja. Laut BAO, USP und WKO zählen Zahlungen mit Bankomat- oder Kreditkarte vor Ort als Barumsatz, ebenso eingelöste eigene Gutscheine. Überweisungen, PayPal und Online-Zahlungen zählen nicht.',
        },
        {
            question: 'Brauche ich in Deutschland eine Kasse fürs Nagelstudio?',
            answer: 'Eine Registrierkassenpflicht wie in Österreich gibt es in Deutschland nicht. Eine offene Ladenkasse ist erlaubt. Wenn du aber elektronisch kassierst, muss das System eine zertifizierte TSE haben und beim Finanzamt gemeldet sein. Einen Beleg musst du bei jedem Verkauf ausgeben.',
        },
        {
            question: 'Was kostet die Registrierkasse von Treatflow?',
            answer: 'Die Kasse ist ein Zusatz zum Booking-Plan und kostet 39 €/Monat zzgl. USt. Einmalig kommen 149 € Einrichtung dazu. Es gibt keine Gebühr pro Verkauf.',
        },
        {
            question: 'Welche Hardware brauche ich?',
            answer: 'Treatflow läuft im Browser. Ein iPad reicht. Dazu empfehlen wir einen handelsüblichen Bondrucker, zum Beispiel von Epson, eine beliebige Geldlade und für Kartenzahlung SumUp Solo. Den Beleg kannst du auch per E-Mail oder als PDF ausgeben.',
        },
        {
            question: 'Kann ich die Kasse vorher testen?',
            answer: 'Ja. Treatflow testest du 14 Tage kostenlos. Die Kasse kannst du in der App zusätzlich 7 Tage im Testmodus nutzen, ohne Einrichtungsgebühr und noch ohne Anmeldung beim Finanzamt.',
        },
    ],
    softwareLink: { href: '/nagelstudio-software', label: 'Software fürs Nagelstudio' },
    schemaName: 'Treatflow Registrierkasse für Nagelstudios',
    schemaDescription:
        'Registrierkasse und Kassensystem für Nagelstudios: RKSV (Österreich) und TSE (Deutschland) über Fiskaly, Kassieren aus dem Termin, Gutscheine, SumUp.',
};

export default function RegistrierkasseNagelstudioPage() {
    return <KasseBranchenPage config={config} />;
}
