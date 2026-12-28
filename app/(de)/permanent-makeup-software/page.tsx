import {
    Calendar, Users, FileText, Bell,
    Clock, ClipboardCheck, Palette, Camera
} from 'lucide-react';
import Script from 'next/script';
import Navigation from '@/app/components/Navigation';
import ProductVideoSection from '@/app/components/ProductVideoSection';
import Footer from '@/app/components/Footer';
import SocialProofBar from '@/app/components/SocialProofBar';
import { generateBreadcrumbSchema } from '@/app/components/Breadcrumbs';
import FeatureHero, { FeatureTitleHighlight } from '@/app/components/FeatureHero';
import {
    FeatureUnderstand,
    FeatureCards,
    FeatureChecklist,
    FeatureFaq,
    FeatureRelated,
    FeaturePageCta,
} from '@/app/components/FeatureSections';
import { generateFaqSchema } from '@/lib/schema';

import { buildHreflangAlternates } from "@/app/i18n/seo";
import { ComparisonBlock, SourcesList } from '@/app/components/comparison/ComparisonPage';
import { JsonLd } from '@/app/site/schema';
import { generateArticleSchema } from '@/lib/schema';

const DATES = { published: '2025-06-01', modified: '2026-12-14' };
const PAGE_URL = 'https://www.treatflow.io/permanent-makeup-software';
const PMU_COMPETITORS = ['shore', 'fresha', 'skinfly', 'pigmatia'] as const;
const breadcrumbItems = [{ label: 'Branchen' }, { label: 'Permanent Makeup Software' }];
const CONSULTING_URL = 'https://meetings-eu1.hubspot.com/olcay-elikci/treatflow-beratung?uuid=1193ce3c-32b4-42ff-96c6-bb0b6752719f';

const faqs = [
    {
        question: 'Eignet sich Treatflow für Microblading und PMU?',
        answer: 'Ja, Treatflow eignet sich für alle PMU-Techniken - Microblading, Powder Brows, Lip Blush, Eyeliner und mehr. Dokumentation und Formulare sind flexibel anpassbar.',
    },
    {
        question: 'Kann ich meine Einwilligungsformulare individualisieren?',
        answer: 'Ja, du kannst eigene Formulare erstellen oder bestehende Vorlagen anpassen. Deine Kunden unterschreiben digital - vor dem Termin oder im Studio.',
    },
    {
        question: 'Können Kunden online Termine buchen?',
        answer: 'Ja, über deinen persönlichen Buchungslink können Kunden rund um die Uhr Termine buchen - für Erstbehandlungen, Nachstiche und Auffrischungen.',
    },
    {
        question: 'Kann ich Fotos zur Behandlung speichern?',
        answer: 'Ja, du kannst bei jeder Behandlung Fotos aufnehmen und der Kundendatei zuordnen. Perfekt für die Vorher-Nachher Dokumentation und dein Portfolio.',
    },
    {
        question: 'Kann ich Pigmente und Chargennummern dokumentieren?',
        answer: 'Ja. In der Behandlungsdokumentation hältst du je Sitzung Pigmente, Farbmischung, Chargennummern, Nadeln und Technik fest – auch per Sprachnotiz. Beim Nachstich siehst du sofort, was beim letzten Mal verwendet wurde.',
    },
    {
        question: 'Wie hole ich die Einwilligung für Vorher-Nachher-Fotos ein?',
        answer: 'Über ein eigenes Formular oder einen eigenen Abschnitt in der Einwilligung: Die Behandlung und die Nutzung der Fotos (z. B. für Instagram oder dein Portfolio) werden getrennt abgefragt und digital unterschrieben. Ausgefüllte Formulare sind manipulationssicher gespeichert.',
    },
    {
        question: 'Werden Formulare vor dem PMU-Termin automatisch verschickt?',
        answer: 'Ja. Du ordnest Anamnese, Aufklärung und Einwilligung den Leistungen zu, z. B. Microblading oder Lip Blush. Nach der Buchung gehen sie automatisch per WhatsApp oder E-Mail an die Kundin; alternativ füllt sie sie am Tablet im Studio aus.',
    },
    {
        question: 'Welche Software für Permanent Make-up gibt es neben Treatflow?',
        answer: 'Häufig genannt werden Shore und Fresha (allgemeine Termin-Software für viele Branchen), SkinFly (Doku-Software mit PMU-Farbarchiv und NiSV-Schwerpunkt) und Pigmatia (iPhone-/iPad-App für PMU). Treatflow verbindet Online-Buchung, Formulare, Pigment-Doku und auf Wunsch eine Kasse für Deutschland und Österreich.',
    },
];

export const metadata = {
    title: 'Permanent Makeup Software: Pigment-Doku & Einwilligung',
    description: 'Software für PMU-Studios: Pigment- und Chargen-Doku, Vorher-Nachher-Fotos, Einwilligung mit getrennter Foto-Freigabe, Nachstich-Termine, Online-Buchung. Vergleich mit Shore, Fresha, SkinFly, Pigmatia.',
    keywords: [
        'Permanent Makeup Software',
        'PMU Software',
        'Software Permanent Makeup Studio',
        'Microblading Software',
        'Permanent Makeup Dokumentation',
        'PMU Einwilligung digital',
        'Permanent Makeup Terminbuchung',
        'Permanent Makeup Kundenverwaltung',
        'PMU Studio Verwaltung',
        'Microblading Terminbuchung',
        'Permanent Makeup Anamnesebogen',
    ],
    alternates: {
        canonical: 'https://www.treatflow.io/permanent-makeup-software',
        ...buildHreflangAlternates("permanent-makeup-software"),
    },
    openGraph: {
        locale: 'de_DE',
        title: 'Permanent Makeup Software: Doku & Verwaltung',
        description: 'Digitale Einwilligungen, Vorher-Nachher Fotos und Online-Buchungen für PMU-Studios.',
        url: 'https://www.treatflow.io/permanent-makeup-software',
        images: [
            {
                url: '/images/og-pmu-software.jpg',
                width: 1200,
                height: 630,
                alt: 'Treatflow - Software für Permanent Makeup Studios',
            },
        ],
    },
};

const painPoints = [
    {
        icon: FileText,
        title: 'Einwilligungen und Aufklärung',
        description: 'Vor jeder PMU-Behandlung sind ausführliche Aufklärung und schriftliche Einwilligung Pflicht. Papiermappen werden unübersichtlich.',
    },
    {
        icon: Camera,
        title: 'Vorher-Nachher Dokumentation',
        description: 'Ergebnisse dokumentieren, Fotos zuordnen und Kunden den Heilungsverlauf zeigen - auf dem Smartphone wird das schnell chaotisch.',
    },
    {
        icon: Clock,
        title: 'Nachstich-Termine koordinieren',
        description: 'PMU-Kunden kommen zur Erstbehandlung und zum Nachstich. Den perfekten Zeitpunkt für den Folgetermin zu koordinieren kostet Zeit.',
    },
    {
        icon: Users,
        title: 'Allergien und Kontraindikationen',
        description: 'Farballergien, Medikamente und Hautkrankheiten müssen vor jeder Pigmentierung erfasst und geprüft werden.',
    },
];

const solutions = [
    {
        icon: ClipboardCheck,
        title: 'Digitale Einwilligungen',
        description: 'Professionelle Aufklärungs- und Einwilligungsbögen, die deine Kunden digital mit Unterschrift ausfüllen - vor dem Termin oder im Studio.',
    },
    {
        icon: Camera,
        title: 'Vorher-Nachher Fotogalerie',
        description: 'Dokumentiere jeden Schritt mit Fotos - von der Vorzeichnung bis zum Endergebnis. Perfekt für dein Portfolio und die Kundenkommunikation.',
    },
    {
        icon: Calendar,
        title: 'Nachstich-Planung',
        description: 'Plane Folgetermine automatisch ein. Deine Kunden werden rechtzeitig an den Nachstich erinnert - im idealen Zeitfenster.',
    },
    {
        icon: Users,
        title: 'Kundenprofile mit Allergien',
        description: 'Erfasse Farbunverträglichkeiten, Medikamente und Kontraindikationen. Bei jedem Termin hast du alle relevanten Infos auf einen Blick.',
    },
    {
        icon: Bell,
        title: 'Pflegehinweise automatisch',
        description: 'Sende deinen Kunden automatisch Nachsorge-Hinweise nach der Behandlung. Für optimale Ergebnisse und weniger Rückfragen.',
    },
    {
        icon: Palette,
        title: 'Behandlungsdetails festhalten',
        description: 'Dokumentiere verwendete Farben, Nadeln, Techniken und Einstellungen pro Behandlung. Ideal für den Nachstich und Auffrischungen.',
    },
];

const features = [
    'Digitale Aufklärung und Einwilligung',
    'Anamnesebögen mit Allergieabfrage',
    'Vorher-Nachher Fotodokumentation',
    'Farbdokumentation pro Behandlung',
    'Nachstich-Terminplanung',
    'Online-Terminbuchung mit Buchungslink',
    'Automatische Terminerinnerungen',
    'Nachsorge-Hinweise automatisch senden',
    'Kundenverwaltung mit Behandlungshistorie',
    'Geburtstagsnachrichten automatisch',
    'DSGVO-konforme Datenspeicherung',
    'Mobil optimiert für Tablet und Smartphone',
];

const related = [
    { href: '/kosmetikstudio-software', title: 'Kosmetikstudio Software', description: 'All-in-One für Studios' },
    { href: '/terminkalender', title: 'Terminsoftware', description: 'Online-Buchung & Kalender' },
    { href: '/kundenverwaltung', title: 'Digitale Kundenkartei', description: 'Kundendaten & Historie' },
    { href: '/anamnesebogen-kosmetikstudio', title: 'Digitale Anamnesebögen', description: 'Formulare & Einwilligungen' },
    { href: '/permanent-makeup-software-deutschland', title: 'PMU Software Deutschland', description: 'Permanent Makeup in ganz Deutschland' },
    { href: '/online-buchungen', title: 'Online-Terminbuchung', description: 'Kunden buchen 24/7 online' },
    { href: '/nachrichtenautomatisierung', title: 'WhatsApp-Erinnerungen', description: 'Weniger No-Shows durch Erinnerungen' },
    { href: '/behandlungsdokumentation-kosmetikstudio', title: 'Behandlungsdokumentation', description: 'NiSV-konforme Dokumentation' },
    { href: '/digitale-anamnese-kosmetikstudio', title: 'Digitale Anamnese', description: 'Formulare vorab per Link ausfüllen' },
];

export default function PermanentMakeupSoftwarePage() {
    return (
        <div className="min-h-screen bg-white">
            <Script
                id="breadcrumb-schema-pmu"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbItems)) }}
            />
            <JsonLd
                data={generateArticleSchema({
                    headline: 'Permanent Makeup Software: Pigment-Doku, Einwilligung und Nachstich',
                    description: 'Software für PMU-Studios im Vergleich mit Shore, Fresha, SkinFly und Pigmatia.',
                    url: PAGE_URL,
                    datePublished: DATES.published,
                    dateModified: DATES.modified,
                    inLanguage: 'de-DE',
                })}
            />
            <Script
                id="faq-schema-pmu"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(faqs)) }}
            />
            <Navigation />

            <FeatureHero
                theme="rose"
                breadcrumbs={breadcrumbItems}
                eyebrow="Software für PMU-Studios"
                eyebrowIcon={Palette}
                title={<>Software für dein <FeatureTitleHighlight theme="rose">Permanent Makeup Studio</FeatureTitleHighlight></>}
                description="Digitale Einwilligungen, Vorher-Nachher Dokumentation und Kundenverwaltung - damit du dich auf perfekte Ergebnisse konzentrieren kannst."
                chips={['Digitale Einwilligung', 'Vorher-Nachher Fotos', 'Nachstich-Planung']}
                primaryCta={{ label: '14 Tage kostenlos testen', href: 'https://app.treatflow.io/auth/register?lang=de', external: true }}
                secondaryCta={{ label: 'Beratung buchen', href: CONSULTING_URL, external: true }}
                image={{
                    src: '/images/branchen/hero-pmu.jpg',
                    alt: 'Permanent Makeup Studio – professioneller Arbeitsplatz',
                }}
            />

            <ProductVideoSection
                title="Treatflow für PMU-Studios in einer Minute"
                description="Online-Buchung, Nachbehandlungen im Blick, digitale Einwilligung und Pigment-Doku per Diktat."
                videoSrc="/videos/branchen/pmu.mp4"
                posterSrc="/images/video/branchen/pmu-poster.jpg"
                posterAlt="Video: Treatflow für PMU-Studios in einer Minute"
            />

            <ComparisonBlock
                modified={DATES.modified}
                answer={{
                    question: 'Welche Software eignet sich für ein Permanent-Make-up-Studio?',
                    text: 'Eine PMU-Software sollte Einwilligung und Aufklärung digital mit Unterschrift abbilden, Pigmente und Chargen je Sitzung dokumentieren, Vorher-Nachher-Fotos mit eigener Foto-Freigabe speichern und Nachstich-Termine planen. Treatflow verbindet das mit Online-Buchung, WhatsApp-Erinnerungen und auf Wunsch einer Kasse für Deutschland und Österreich. Als Alternativen werden oft Shore, Fresha, SkinFly und Pigmatia genannt.',
                }}
                keyPoints={[
                    'Pigment-, Farb- und Chargen-Doku je Sitzung, auch per Sprachnotiz',
                    'Vorher-Nachher-Fotos direkt am Termin, Einwilligung mit getrennter Foto-Freigabe',
                    'Anamnese, Aufklärung und Einwilligung je Leistung automatisch vorab per WhatsApp oder E-Mail',
                    'Nachstich- und Auffrischungstermine planen, Erinnerungen per WhatsApp und E-Mail (keine SMS)',
                    'Online-Buchung ohne Provision, Kasse für DE (TSE) und AT (RKSV) als Add-on',
                ]}
                tableTitle="PMU-Software im Vergleich"
                tableIntro="Treatflow neben Anbietern, die bei der Suche nach PMU-Software häufig genannt werden."
                competitors={[...PMU_COMPETITORS]}
                rows={['zielgruppe', 'termine', 'doku', 'kasse', 'erinnerungen', 'preis', 'test', 'support']}
                notes={[
                    'Einordnung: Shore und Fresha sind Termin-Software für viele Branchen mit Kundenprofilen und Fotos; Fresha hat Formulare mit Unterschrift. SkinFly ist auf Dokumentation spezialisiert und hat ein PMU-Farb- und Nadelarchiv mit Chargen. Pigmatia ist eine günstige App für iPhone und iPad, die Daten auf dem Gerät speichert – eine Online-Buchung wird dort nicht genannt.',
                    ['Mehr Vergleiche: ', { text: 'Treatflow vs. SkinFly', href: '/treatflow-vs-skinfly' }, ', ', { text: 'Shore-Alternativen', href: '/shore-alternative' }, ', ', { text: 'alle Vergleiche', href: '/kosmetikstudio-software-vergleich' }, '.'],
                ]}
            />

            <FeatureUnderstand
                theme="rose"
                title="Herausforderungen im PMU-Alltag"
                description="Permanent Makeup verlangt Präzision - bei der Arbeit und bei der Verwaltung."
                items={painPoints.map((point) => ({ icon: point.icon, title: point.title, text: point.description }))}
            />

            <FeatureCards
                theme="rose"
                title="So hilft Treatflow deinem PMU-Studio"
                description="Speziell für die Anforderungen von Permanent Makeup und Microblading entwickelt."
                items={solutions.map((solution) => ({ icon: solution.icon, title: solution.title, text: solution.description }))}
            />

            <FeatureChecklist
                tone="gray"
                title="Alle Funktionen für PMU-Studios"
                items={features}
            />

            <SocialProofBar />

            <FeatureFaq title="Häufige Fragen" items={faqs} />

            <FeatureRelated
                title="Weitere Funktionen für dein Studio"
                description="Treatflow vereint Terminkalender, Kundenverwaltung, Formulare und Dokumentation in einer Plattform."
                items={related}
            />

            <section className="py-12 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-xl font-bold text-gray-950 mb-4">Quellen und Methodik</h2>
                    <SourcesList competitors={[...PMU_COMPETITORS]} />
                </div>
            </section>

            <FeaturePageCta
                theme="rose"
                title="Bereit für ein digitales PMU-Studio?"
                description="Teste Treatflow 14 Tage kostenlos und erlebe, wie viel einfacher Dokumentation und Verwaltung sein können."
                primaryHref="https://app.treatflow.io/auth/register?lang=de"
                secondaryLabel="Beratung buchen"
                secondaryHref={CONSULTING_URL}
                secondaryExternal
            />

            <Footer />
        </div>
    );
}
