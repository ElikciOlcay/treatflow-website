import {
    Calendar, Users, FileText, Shield, Bell,
    Clock, ClipboardCheck, Leaf, Mic, Receipt
} from 'lucide-react';
import type { Metadata } from 'next';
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
import { DEMO_BOOKING_URL } from '@/app/i18n/market-access';
import { meetTheStudioEpisodes, meetTheStudioVideoSchema } from '@/app/site/content/meet-the-studio';
import { JsonLd } from '@/app/site/schema';
import { generateFaqSchema } from '@/lib/schema';
import { TREATFLOW_PRICING, formatEur } from '@/lib/treatflow-pricing';

/** Nur Deutsch: Den Beruf Heilpraktiker gibt es in dieser Form nur in Deutschland. */
const PAGE_URL = 'https://www.treatflow.io/heilpraktiker-software';
const REGISTER_URL = 'https://app.treatflow.io/auth/register?lang=de';
const breadcrumbItems = [{ label: 'Branchen' }, { label: 'Heilpraktiker Software' }];

/** Folge 03: Interview mit Heilpraktikerin Vanessa Nikolaidis. */
const interview = meetTheStudioEpisodes.find((episode) => episode.episode === 3);

const faqs = [
    {
        question: 'Welche Software eignet sich für Heilpraktiker?',
        answer: 'Treatflow passt für Heilpraktiker und Naturheilpraxen mit Selbstzahlern, auch mit ästhetischem Schwerpunkt. Patientenakte, Anamnese, Aufklärung mit Unterschrift, Dokumentation, Termine und Online-Buchung liegen in einem System. Wer automatisch nach GebüH abrechnen will, braucht dafür eine spezialisierte Abrechnungssoftware.',
    },
    {
        question: 'Kann ich mit Treatflow nach GebüH abrechnen?',
        answer: 'Nein. Treatflow hat keine GebüH-Ziffern und keine Abrechnung mit Krankenkassen. Du schreibst Rechnungen mit deinen eigenen Leistungen und Preisen. Den Hinweis auf die Steuerbefreiung nach § 4 Nr. 14 UStG und eine Diagnose kannst du ergänzen.',
    },
    {
        question: 'Kann ich umsatzsteuerfreie und umsatzsteuerpflichtige Leistungen anbieten?',
        answer: 'Ja. In Rechnungen legst du den Steuersatz je Position fest, für Heilbehandlungen zum Beispiel 0 % mit dem Hinweis auf § 4 Nr. 14 UStG. Welche deiner Leistungen steuerfrei sind, klärst du mit deiner Steuerberatung.',
    },
    {
        question: 'Können Patienten den Anamnesebogen vor dem Termin ausfüllen?',
        answer: 'Ja. Du verschickst Anamnese, Aufklärung und Einwilligung per Link. Patienten füllen alles zu Hause aus und unterschreiben digital. Die Bögen liegen danach in der Patientenakte.',
    },
    {
        question: 'Kann ich eigene Anamnesebögen verwenden?',
        answer: 'Ja. Du baust deine Bögen im Formular-Editor nach oder passt eine Vorlage an – mit bedingten Fragen, Skizzen auf Gesichts- und Körpervorlagen und Unterschrift.',
    },
    {
        question: 'Hilft Treatflow bei der Dokumentationspflicht?',
        answer: 'Ja. Behandelnde müssen Anamnese, Befunde, Behandlungen, Aufklärung und Einwilligung dokumentieren und die Akte in der Regel zehn Jahre aufbewahren (§ 630f BGB). In Treatflow liegt das je Patient an einem Ort. Für den vollständigen Inhalt bleibst du selbst verantwortlich.',
    },
    {
        question: 'Wo liegen die Gesundheitsdaten meiner Patienten?',
        answer: 'Verschlüsselt auf Servern in der EU. Treatflow ist für die Arbeit nach DSGVO ausgelegt. Die Daten gehören deiner Praxis und lassen sich jederzeit exportieren.',
    },
    {
        question: 'Was kostet Treatflow für Heilpraktiker?',
        answer: `Basic mit Patientenakte, Formularen und Dokumentation kostet ab ${formatEur(TREATFLOW_PRICING.basic.monthly)} im Monat. Booking mit Terminkalender, Online-Buchung, Erinnerungen und Rechnungen kostet ab ${formatEur(TREATFLOW_PRICING.booking.monthly)} im Monat. Die Kasse gibt es als Add-on dazu. Alle Preise ${TREATFLOW_PRICING.vatNote} Du testest ${TREATFLOW_PRICING.trialDays} Tage kostenlos.`,
    },
];

export const metadata: Metadata = {
    title: 'Heilpraktiker Software: Akte, Anamnese & Termine',
    description: 'Software für Heilpraktiker und Naturheilpraxen: Patientenakte, digitale Anamnese, Aufklärung mit Unterschrift, Online-Buchung und Rechnungen. 14 Tage gratis.',
    keywords: [
        'Heilpraktiker Software',
        'Software für Heilpraktiker',
        'Praxissoftware Heilpraktiker',
        'Naturheilpraxis Software',
        'Heilpraktiker Terminbuchung',
        'Heilpraktiker Online Terminbuchung',
        'Anamnesebogen Heilpraktiker digital',
        'Patientenakte Heilpraktiker',
        'Dokumentation Heilpraktiker',
        'Heilpraktiker Rechnung Software',
    ],
    alternates: { canonical: PAGE_URL },
    openGraph: {
        locale: 'de_DE',
        title: 'Heilpraktiker Software: Akte, Anamnese & Termine',
        description: 'Patientenakte, digitale Anamnese, Aufklärung, Online-Buchung und Rechnungen für Heilpraktiker.',
        url: PAGE_URL,
        images: [{ url: '/images/og-heilpraktiker-software.jpg', width: 1200, height: 630, alt: 'Treatflow - Software für Heilpraktiker' }],
    },
};

const painPoints = [
    { icon: FileText, title: 'Anamnese auf Papier', text: 'Mehrseitige Bögen werden ausgedruckt, im Wartebereich ausgefüllt, eingescannt und abgeheftet. Unleserliche Stellen fragst du nach.' },
    { icon: Clock, title: 'Doku nach Feierabend', text: 'Befund, Behandlung und Verlauf müssen in die Akte. Oft bleibt das liegen, bis der letzte Patient gegangen ist.' },
    { icon: Calendar, title: 'Telefon während der Behandlung', text: 'Wer allein arbeitet, kann während einer Sitzung nicht ans Telefon. Terminanfragen landen auf der Mailbox.' },
    { icon: Receipt, title: 'Rechnungen von Hand', text: 'Name, Leistung, Diagnose und Steuerhinweis tippst du für jede Rechnung neu ab.' },
];

const solutions = [
    { icon: ClipboardCheck, title: 'Anamnese vor dem Termin', text: 'Patienten füllen den Bogen per Link zu Hause aus. Du liest Vorerkrankungen, Medikamente und Allergien schon vor dem Gespräch.' },
    { icon: Shield, title: 'Aufklärung mit Unterschrift', text: 'Aufklärung und Einwilligung werden am Smartphone oder Tablet unterschrieben und in der Akte abgelegt.' },
    { icon: Users, title: 'Patientenakte mit Verlauf', text: 'Termine, Befunde, Fotos, Formulare und Notizen stehen je Patient an einem Ort.' },
    { icon: Mic, title: 'Dokumentation per Diktat', text: 'Du sprichst deine Notiz, Treatflow macht daraus Text. Auf Wunsch glättet die KI die Formulierung.' },
    { icon: Bell, title: 'Online-Buchung und Erinnerungen', text: 'Patienten buchen rund um die Uhr selbst und werden per WhatsApp oder E-Mail an den Termin erinnert.' },
    { icon: Receipt, title: 'Rechnung aus dem Termin', text: 'Leistung und Preis kommen aus dem Termin. Diagnose und der Hinweis auf § 4 Nr. 14 UStG lassen sich ergänzen.' },
];

const features = [
    'Digitale Anamnesebögen per Link',
    'Aufklärung und Einwilligung mit Unterschrift',
    'Eigene Formulare im Editor',
    'Skizzen auf Gesichts- und Körpervorlagen',
    'Patientenakte mit Behandlungsverlauf',
    'Fotodokumentation',
    'Dokumentation per Sprachdiktat',
    'Produkte und Chargen je Behandlung',
    'Online-Terminbuchung',
    'Erinnerungen per WhatsApp und E-Mail',
    'Rechnungen als PDF, auch umsatzsteuerfrei',
    'Kasse mit TSE als Add-on',
];

const related = [
    { href: '/aesthetische-medizin-software', title: 'Ästhetische Medizin', description: 'Software für ästhetische Praxen' },
    { href: '/massage-software', title: 'Massage Software', description: 'Termine und Gesundheitsfragebögen' },
    { href: '/formulare', title: 'Digitale Formulare', description: 'Anamnese, Aufklärung, Einwilligung' },
    { href: '/behandlungsdokumentation', title: 'Behandlungsdokumentation', description: 'Verlauf, Fotos und Sprachdiktat' },
    { href: '/online-buchungen', title: 'Online-Terminbuchung', description: 'Termine rund um die Uhr' },
    { href: '/rechnungen', title: 'Rechnungen', description: 'Aus dem Termin, als PDF per E-Mail' },
    { href: '/nachrichtenautomatisierung', title: 'WhatsApp-Erinnerungen', description: 'Weniger vergessene Termine' },
    { href: '/meet-the-studio', title: 'Meet the Studio', description: 'Interviews aus echten Praxen' },
];

export default function HeilpraktikerSoftwarePage() {
    return (
        <div className="min-h-screen bg-white">
            <JsonLd data={generateBreadcrumbSchema(breadcrumbItems)} />
            <JsonLd data={generateFaqSchema(faqs)} />
            {interview && <JsonLd data={meetTheStudioVideoSchema(interview)} />}
            <Navigation />

            <FeatureHero
                theme="emerald"
                breadcrumbs={breadcrumbItems}
                eyebrow="Software für Naturheilpraxen"
                eyebrowIcon={Leaf}
                title={<>Software für <FeatureTitleHighlight theme="emerald">Heilpraktiker</FeatureTitleHighlight></>}
                description="Anamnese, Aufklärung, Patientenakte und Termine in einem System. Damit nach der Behandlung kein Papierkram übrig bleibt."
                chips={['Patientenakte', 'Digitale Anamnese', 'Online-Buchung']}
                primaryCta={{ label: '14 Tage kostenlos testen', href: REGISTER_URL, external: true }}
                secondaryCta={{ label: 'Beratung buchen', href: DEMO_BOOKING_URL, external: true }}
                image={{
                    src: '/images/branchen/hero-heilpraktiker.jpg',
                    alt: 'Heilpraktikerin dokumentiert am Tablet in ihrer Praxis',
                }}
            />

            {interview && (
                <ProductVideoSection
                    title="Heilpraktikerin Vanessa über ihren Praxisalltag"
                    description={interview.text}
                    videoSrc={interview.video.src}
                    posterSrc={interview.video.poster}
                    posterAlt={interview.video.posterAlt}
                />
            )}

            <FeatureUnderstand
                theme="rose"
                title="Was in der Naturheilpraxis Zeit kostet"
                description="Viele Heilpraktiker führen ihre Praxis allein. Jede Minute Verwaltung fehlt bei den Patienten."
                items={painPoints}
            />

            <FeatureCards
                theme="emerald"
                title="So hilft Treatflow deiner Praxis"
                description="Vom Anamnesebogen bis zur Rechnung bleibt alles beim Patienten."
                items={solutions}
            />

            <FeatureChecklist
                tone="gray"
                title="Alle Funktionen für Heilpraktiker"
                items={features}
            />

            <SocialProofBar />

            <FeatureFaq title="Häufige Fragen" items={faqs} />

            <FeatureRelated
                title="Weitere Funktionen für deine Praxis"
                description="Treatflow vereint Termine, Patientenakte, Formulare und Dokumentation."
                items={related}
            />

            <FeaturePageCta
                theme="emerald"
                title="Bereit für eine Praxis ohne Papierstapel?"
                description="Teste Treatflow 14 Tage kostenlos mit deinen eigenen Bögen und Leistungen."
                primaryHref={REGISTER_URL}
                secondaryLabel="Beratung buchen"
                secondaryHref={DEMO_BOOKING_URL}
                secondaryExternal
            />

            <Footer />
        </div>
    );
}
