import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  CalendarCheck,
  Check,
  CreditCard,
  GraduationCap,
  Headphones,
  Lightbulb,
  MapPin,
  MoveRight,
  Receipt,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  UserRoundCheck,
} from "lucide-react";
import PricingSection from "@/app/components/PricingSection";
import FAQSection from "@/app/components/FAQSection";
import HomeSeoLinks from "@/app/components/home/HomeSeoLinks";
import { APP_REGISTER_BY_MARKET, demoBookingUrl } from "@/app/i18n/market-access";
import { resolveHrefOrHome } from "@/app/i18n/site-pages";
import { homeDe } from "@/app/site/content/home/de";
import { BrowserFrame, PhoneFrame } from "./devices";
import { CountUp, Reveal } from "./motion";
import ReviewsAndFilm, { type Review } from "./ReviewsAndFilm";

/**
 * ENTWURF neue Startseite (Stil: große Produktbilder, ruhige Flächen, gezielte Bewegung).
 * Vorerst nur Deutsch und unter /startseite-neu. Texte kommen nach Freigabe in
 * app/site/content/home/<lang>.ts, damit alle 8 Sprachen sie bekommen.
 */

const market = "de" as const;
const href = (page: Parameters<typeof resolveHrefOrHome>[1]) => resolveHrefOrHome(market, page);

const industries = [
  { label: "Kosmetikstudio", img: "/images/branchen/hero-kosmetikstudio.jpg", page: "beauty-salon-software" },
  { label: "Ästhetik & Medizin", img: "/images/branchen/hero-aesthetik.jpg", page: "aesthetic-clinic-software" },
  { label: "Laser-Haarentfernung", img: "/images/branchen/hero-laser.jpg", page: "laser-hair-removal-software" },
  { label: "Nagelstudio", img: "/images/branchen/hero-nagelstudio.jpg", page: "nail-salon-software" },
  { label: "Wimpern & Brauen", img: "/images/branchen/hero-lash.jpg", page: "lash-studio-software" },
  { label: "Permanent Make-up", img: "/images/branchen/hero-pmu.jpg", page: "permanent-makeup-software" },
  { label: "Spa & Wellness", img: "/images/branchen/hero-spa.jpg", page: "spa-wellness-software" },
  { label: "Massage", img: "/images/branchen/hero-massage.jpg", page: "massage-software" },
  { label: "Tattoo", img: "/images/branchen/hero-tattoo.jpg", page: "tattoo-studio-software" },
] as const;

const trust = [
  { icon: ShieldCheck, label: "DSGVO-konform" },
  { icon: MapPin, label: "Server in der EU" },
  { icon: Sparkles, label: "Made in Austria" },
  { icon: Receipt, label: "TSE & RKSV" },
  { icon: UserRoundCheck, label: "NiSV-Dokumentation" },
];

const pillars = [
  {
    title: "Organisieren",
    text: "Kalender mit Mitarbeiter- und Raumspalten, Schichtplan, Warteliste und eine Kundenakte, in der alles zusammenläuft.",
  },
  {
    title: "Wachsen",
    text: "Online-Buchung ohne Provision, automatische Erinnerungen, Newsletter, Gutscheine und Workflows, die Kunden zurückholen.",
  },
  {
    title: "Kassieren",
    text: "Fiskalkonforme Kasse direkt aus dem Termin, Kartenzahlung, Online-Zahlung und Klarna mit Treatflow Pay.",
  },
];

const reviews: Review[] = [
  {
    title: "Unschlagbar im Preis",
    text: "Treatflow ist die ultimative Lösung für meine Praxis. Intuitiv zu bedienen, und mein Wunsch nach einer Lexware-Anbindung wurde innerhalb eines Tages umgesetzt.",
    name: "Stefanie Ruschmann",
    studio: "Google-Bewertung",
  },
  {
    title: "Support, der wirklich hilft",
    text: "Wir sind mehr als zufrieden. Der Support ist herausragend, immer freundlich und lösungsorientiert. Klare Empfehlung.",
    name: "Velura Saarburg",
    studio: "Laser-Haarentfernung",
  },
  {
    title: "Von Phorest gewechselt",
    text: "Bei Phorest war ich bei ca. 300 Euro im Monat, bei Treatflow unter 100 Euro. Kann ich mit bestem Gewissen empfehlen.",
    name: "Sharon Ulbrich-Decker",
    studio: "Google-Bewertung",
  },
  {
    title: "Erleichtert die Arbeit enorm",
    text: "Ich nutze Treatflow erst seit Kurzem und bin jetzt schon begeistert. Es erleichtert die Arbeit enorm und ist NiSV-konform.",
    name: "Nadja Neumann",
    studio: "Google-Bewertung",
  },
  {
    title: "Wunsch extra umgesetzt",
    text: "Es wird auf individuelle Bedürfnisse eingegangen. Eine Funktion, die ich mir gewünscht habe, wurde extra für mich umgesetzt.",
    name: "Selina Klingshirn",
    studio: "Google-Bewertung",
  },
  {
    title: "Durchdachtes Konzept",
    text: "Benutzerfreundliche Oberfläche und ein durchdachtes Konzept. Ich nutze es täglich und bin sehr begeistert.",
    name: "Pia Patricia",
    studio: "Google-Bewertung",
  },
];

const support = [
  { icon: UserRoundCheck, title: "Persönliche Einrichtung", text: "Wir richten Treatflow gemeinsam mit dir ein: Leistungen, Team, Öffnungszeiten." },
  { icon: Truck, title: "Kostenloser Datenumzug", text: "Deine Kunden aus dem alten System oder aus Excel übernehmen wir für dich." },
  { icon: Headphones, title: "Support auf Deutsch", text: "Per Chat und E-Mail, von Menschen, die Treatflow selbst bauen." },
  { icon: GraduationCap, title: "Hilfe & Academy", text: "Kurze Anleitungen und Videos direkt in der App, für dich und dein Team." },
  { icon: Lightbulb, title: "Deine Wünsche zählen", text: "Viele Funktionen sind entstanden, weil Studios sie sich gewünscht haben." },
  { icon: ShieldCheck, title: "Sicher & DSGVO-konform", text: "Verschlüsselte Daten auf EU-Servern, mit Rollen und Rechten für dein Team." },
];

function GradientWord({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
      {children}
    </span>
  );
}

function PrimaryButton({ children, dark = true }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <a
      href={APP_REGISTER_BY_MARKET[market]}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold transition-all ${
        dark ? "bg-gray-950 text-white hover:bg-gray-800" : "bg-white text-gray-950 hover:bg-gray-100"
      }`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </a>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-gray-700">
          <Check className="mt-1 h-4 w-4 flex-shrink-0 text-indigo-600" strokeWidth={2.5} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function MoreLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link href={to} className="group mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-gray-950">
      {children}
      <MoveRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

/** Kleine Hinweiskarte, die im Hero einmal erscheint (wie eine echte Benachrichtigung). */
function Toast({
  icon: Icon,
  tone,
  title,
  text,
  delay,
  className,
}: {
  icon: typeof BellRing;
  tone: string;
  title: string;
  text: string;
  delay: number;
  className: string;
}) {
  return (
    <div
      style={{ animationDelay: `${delay}ms` }}
      className={`absolute z-20 hidden items-center gap-3 rounded-2xl bg-white/95 py-3 pl-3 pr-5 shadow-[0_20px_50px_-20px_rgba(30,27,75,0.45)] ring-1 ring-gray-900/5 backdrop-blur animate-toast-in motion-reduce:animate-none md:flex ${className}`}
    >
      <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${tone}`}>
        <Icon className="h-4 w-4" />
      </span>
      <span className="text-left">
        <span className="block text-[13px] font-semibold text-gray-950">{title}</span>
        <span className="block text-xs text-gray-500">{text}</span>
      </span>
    </div>
  );
}

export default function NewHomePage() {
  const demoUrl = demoBookingUrl(market);

  return (
    <main className="overflow-x-clip">
      {/* ───────────── 1. Hero ───────────── */}
      <section className="relative pt-28 lg:pt-32">
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span
            className="mb-7 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm text-gray-700 ring-1 ring-gray-200"
          >
            <span className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </span>
            <span>
              <strong className="font-semibold text-gray-950">4,6</strong> auf Google<span className="hidden sm:inline"> · 500+ Studios vertrauen Treatflow</span>
            </span>
          </span>
          <h1 className="text-[2.6rem] font-bold leading-[1.04] tracking-[-0.035em] text-gray-950 sm:text-6xl lg:text-7xl">
            Die Software für dein <GradientWord>Kosmetikstudio</GradientWord>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 sm:text-xl">
            Termine, Online-Buchung, Kundenakte, Formulare, Dokumentation und Kasse. Alles in einer App, ohne Provision pro Buchung.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <PrimaryButton>14 Tage kostenlos testen</PrimaryButton>
            {demoUrl && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-gray-950 ring-1 ring-gray-300 transition-colors hover:ring-gray-950"
              >
                Demo buchen
              </a>
            )}
          </div>
          <p className="mt-5 text-sm text-gray-500">Ohne Kreditkarte · In 2 Minuten startklar · Kostenloser Datenumzug</p>
        </div>

        {/* Produktbild auf Farbverlauf, Zahlen darunter */}
        <div className="relative mt-14 lg:mt-16">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[38%]" aria-hidden="true">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-500" />
            <div className="absolute inset-0 bg-[radial-gradient(60%_80%_at_15%_20%,rgba(56,189,248,0.55),transparent_60%),radial-gradient(50%_70%_at_90%_10%,rgba(244,114,182,0.6),transparent_60%)]" />
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-transparent" />
          </div>

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
            <div className="relative animate-toast-in motion-reduce:animate-none" style={{ animationDelay: "150ms" }}>
              <BrowserFrame
                src="/images/startseite/kalender.jpg"
                alt="Treatflow Terminkalender mit Mitarbeiterspalten im Studio Aurora"
                priority
                sizes="(max-width: 1200px) 100vw, 1100px"
              />
              <PhoneFrame
                src="/images/startseite/handy-uebersicht.jpg"
                alt="Treatflow auf dem Handy: Tagesübersicht mit heutigen Terminen"
                width={416}
                height={898}
                priority
                className="absolute -bottom-8 right-2 w-[30%] max-w-[250px] sm:right-6 lg:-right-8 lg:w-[22%]"
              />
              <Toast
                icon={CalendarCheck}
                tone="bg-indigo-50 text-indigo-600"
                title="Neue Online-Buchung"
                text="Hydrafacial Signature · Do 10:45"
                delay={900}
                className="-left-6 top-[22%] lg:-left-14"
              />
              <Toast
                icon={BellRing}
                tone="bg-emerald-50 text-emerald-600"
                title="Erinnerung zugestellt"
                text="per WhatsApp · Termin bestätigt"
                delay={1700}
                className="-left-4 top-[58%] lg:-left-20"
              />
              <Toast
                icon={CreditCard}
                tone="bg-fuchsia-50 text-fuchsia-600"
                title="139,00 € kassiert"
                text="Beleg signiert · per Karte"
                delay={2500}
                className="-top-6 right-[26%] lg:right-[20%]"
              />
            </div>
          </div>

          <div className="relative mx-auto grid max-w-5xl grid-cols-2 gap-y-10 px-4 pb-20 pt-20 text-center text-white sm:px-6 lg:grid-cols-4 lg:pb-24 lg:pt-24">
            <div>
              <div className="text-4xl font-bold tracking-tight sm:text-5xl">
                <CountUp to={500} suffix="+" />
              </div>
              <div className="mt-1 text-sm text-white/80">Studios vertrauen Treatflow</div>
            </div>
            <div>
              <div className="text-4xl font-bold tracking-tight sm:text-5xl">
                <CountUp to={4.6} decimals={1} />
              </div>
              <div className="mt-1 text-sm text-white/80">Sterne auf Google</div>
            </div>
            <div>
              <div className="text-4xl font-bold tracking-tight sm:text-5xl">0 €</div>
              <div className="mt-1 text-sm text-white/80">Provision pro Buchung</div>
            </div>
            <div>
              <div className="text-4xl font-bold tracking-tight sm:text-5xl">
                <CountUp to={14} />
              </div>
              <div className="mt-1 text-sm text-white/80">Tage kostenlos testen</div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── 2. Branchen ───────────── */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-bold tracking-[-0.03em] text-gray-950 sm:text-5xl">Gemacht für Studios mit Behandlungen</h2>
            <p className="mt-5 text-lg text-gray-600">
              Ob Gesichtsbehandlung, Laser oder Wimpern: Treatflow passt sich an deine Leistungen, Räume und Geräte an.
            </p>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {industries.map((item, i) => (
              <Reveal key={item.label} delay={(i % 3) * 90}>
                <Link
                  href={href({ page: item.page })}
                  className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100 sm:rounded-3xl"
                >
                  <Image
                    src={item.img}
                    alt={`Treatflow für ${item.label}`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-gray-950/75 via-gray-950/10 to-transparent" />
                  <span className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-base font-semibold text-white sm:bottom-5 sm:left-6 sm:right-6 sm:text-xl">
                    {item.label}
                    <ArrowRight className="h-5 w-5 -translate-x-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm font-medium text-gray-500">
            {trust.map(({ icon: Icon, label }) => (
              <span key={label} className="inline-flex items-center gap-2">
                <Icon className="h-4 w-4 text-gray-400" />
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── 3. Drei Säulen ───────────── */}
      <section className="bg-indigo-50/70 py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="max-w-2xl text-4xl font-bold tracking-[-0.03em] text-gray-950 sm:text-5xl">
            Alles, was dein Studio im Alltag braucht
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-gray-600">Eine App statt fünf. Nichts wird doppelt eingetragen.</p>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {pillars.map((p, i) => (
              <div key={p.title} className="border-t border-indigo-200 pt-6">
                <div className="mb-3 text-sm font-semibold text-indigo-600">0{i + 1}</div>
                <h3 className="text-xl font-semibold text-gray-950">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-gray-600">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── 4. Funktionen im Wechsel ───────────── */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-6xl space-y-28 px-4 sm:px-6 lg:space-y-40">
          {/* Online-Buchung */}
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-gray-950 sm:text-5xl">
                Kunden buchen <GradientWord>selbst</GradientWord>. Rund um die Uhr.
              </h2>
              <p className="mt-5 text-lg text-gray-600">Deine eigene Buchungsseite, ohne Marktplatz und ohne Provision pro Termin.</p>
              <div className="mt-8">
                <CheckList
                  items={[
                    "Buchungslink für Instagram, Google und deine Website",
                    "Automatische Erinnerungen per WhatsApp und E-Mail gegen No-Shows",
                    "Anzahlung oder Online-Zahlung bei der Buchung, wenn du willst",
                  ]}
                />
              </div>
              <MoreLink to={href({ page: "online-booking" })}>Mehr zur Online-Buchung</MoreLink>
            </div>
            <Reveal className="relative pb-10 pr-6 sm:pr-10">
              <BrowserFrame src="/images/startseite/buchungsseite.jpg" alt="Buchungsseite von Studio Aurora mit Leistungsauswahl" url="app.treatflow.io" />
              <PhoneFrame
                src="/images/startseite/handy-buchung.jpg"
                alt="Online-Buchung auf dem Handy: Hydrafacial Signature ausgewählt"
                width={361}
                height={788}
                className="absolute -bottom-4 right-0 w-[30%] max-w-[190px]"
              />
            </Reveal>
          </div>

          {/* Kundenakte & Dokumentation */}
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative order-last pb-14 pl-6 sm:pl-12 lg:order-first">
              <BrowserFrame src="/images/startseite/kunden.jpg" alt="Kundenliste in Treatflow mit Suche und letztem Besuch" />
              <BrowserFrame
                src="/images/startseite/dokumentation.jpg"
                alt="Behandlungsvorlagen für Hydrafacial, Laser und PMU"
                className="absolute -bottom-2 -left-0 w-[62%] sm:-left-2"
                sizes="(max-width: 1024px) 60vw, 35vw"
              />
            </Reveal>
            <div>
              <h2 className="text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-gray-950 sm:text-5xl">
                Alle Kunden, jede Behandlung. <GradientWord>Auf einen Blick.</GradientWord>
              </h2>
              <p className="mt-5 text-lg text-gray-600">Die digitale Kundenakte ersetzt Karteikarten, Ordner und Fotos auf dem Privathandy.</p>
              <div className="mt-8">
                <CheckList
                  items={[
                    "Anamnese und Einwilligungen digital unterschreiben, auch vorab per Link",
                    "Behandlungen mit Parametern, Produkten und Vorher-nachher-Fotos dokumentieren",
                    "NiSV-Nachweise für Laser und IPL sauber abgelegt",
                  ]}
                />
              </div>
              <MoreLink to={href({ page: "client-records" })}>Mehr zur Kundenakte</MoreLink>
            </div>
          </div>

          {/* Kasse & Treatflow Pay */}
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-gray-950 sm:text-5xl">
                Kassieren mit <GradientWord>wenigen Klicks</GradientWord>
              </h2>
              <p className="mt-5 text-lg text-gray-600">Direkt aus dem Termin: Leistung und Kunde sind schon im Warenkorb.</p>
              <div className="mt-8">
                <CheckList
                  items={[
                    "Fiskalkonform mit TSE in Deutschland und RKSV in Österreich",
                    "Bar, Karte, Gutschein, Online-Zahlung oder Klarna mit Treatflow Pay",
                    "Tagesabschluss und Export für deine Steuerberatung",
                  ]}
                />
              </div>
              <MoreLink to={href({ page: "point-of-sale" })}>Mehr zur Kasse</MoreLink>
            </div>
            <Reveal className="relative pb-10">
              <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-indigo-100 via-violet-50 to-fuchsia-100" aria-hidden="true" />
              <BrowserFrame
                src="/images/startseite/kasse.jpg"
                alt="Treatflow Kasse mit Warenkorb: Hydrafacial und Hyaluron Serum"
                url="kasse.treatflow.io"
                width={1164}
                height={728}
              />
              <div className="absolute -bottom-1 left-6 flex items-center gap-3 rounded-2xl bg-white py-3 pl-3 pr-5 shadow-[0_20px_50px_-20px_rgba(30,27,75,0.45)] ring-1 ring-gray-900/5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Receipt className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-[13px] font-semibold text-gray-950">Beleg per QR-Code</span>
                  <span className="block text-xs text-gray-500">ohne Papier, direkt aufs Handy</span>
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────── 5. Bewertungen & Film ───────────── */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="mb-12 max-w-2xl">
            <h2 className="text-4xl font-bold tracking-[-0.03em] text-gray-950 sm:text-5xl">Studios, die Treatflow lieben</h2>
            <p className="mt-4 text-lg text-gray-600">Echte Stimmen aus unseren Google-Bewertungen.</p>
          </Reveal>
          <ReviewsAndFilm
            reviews={reviews}
            film={{
              src: homeDe.video!.videoSrc!,
              poster: homeDe.video!.posterSrc!,
              alt: homeDe.video!.posterAlt!,
              label: "Produktfilm abspielen",
              caption: "Treatflow in einer Minute",
              sub: "So sieht dein Studioalltag mit Treatflow aus",
            }}
          />
        </div>
      </section>

      {/* ───────────── 6. Betreuung ───────────── */}
      <section className="bg-gray-50 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="max-w-2xl text-4xl font-bold tracking-[-0.03em] text-gray-950 sm:text-5xl">Wir lassen dich nicht allein</h2>
          <p className="mt-4 max-w-2xl text-lg text-gray-600">Vom ersten Tag an persönlich betreut. Ohne Aufpreis.</p>
          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {support.map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon className="mb-4 h-6 w-6 text-indigo-600" />
                <h3 className="text-lg font-semibold text-gray-950">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-gray-600">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {demoUrl && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-3xl bg-white p-7 ring-1 ring-gray-200 transition-shadow hover:shadow-lg"
              >
                <h3 className="text-lg font-semibold text-gray-950">Persönliche Demo</h3>
                <p className="mt-2 text-[15px] text-gray-600">Wir gehen Treatflow gemeinsam mit deinen Abläufen durch.</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gray-950">
                  Termin wählen <MoveRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            )}
            <Link href={href({ page: "contact" })} className="group rounded-3xl bg-white p-7 ring-1 ring-gray-200 transition-shadow hover:shadow-lg">
              <h3 className="text-lg font-semibold text-gray-950">Kontakt</h3>
              <p className="mt-2 text-[15px] text-gray-600">Schreib uns deine Frage, wir melden uns persönlich bei dir.</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gray-950">
                Zum Kontakt <MoveRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ───────────── 7. Preise & FAQ (bestehende Bausteine) ───────────── */}
      <PricingSection content={homeDe.pricing} market={market} />
      <FAQSection content={homeDe.faq} market={market} />

      {/* ───────────── 8. Abschluss ───────────── */}
      <section className="px-4 pb-24 sm:px-6">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gray-950 px-6 py-20 text-center sm:px-12 lg:py-24">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_70%_at_20%_110%,rgba(99,102,241,0.55),transparent_60%),radial-gradient(45%_60%_at_85%_-10%,rgba(217,70,239,0.45),transparent_60%)]"
            aria-hidden="true"
          />
          <div className="relative">
            <h2 className="mx-auto max-w-3xl text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              Bereit für weniger Chaos im Studio?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">
              Teste Treatflow 14 Tage kostenlos. Ohne Kreditkarte, jederzeit kündbar.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <PrimaryButton dark={false}>Jetzt kostenlos testen</PrimaryButton>
              {demoUrl && (
                <a
                  href={demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full px-6 py-3.5 text-[15px] font-semibold text-white ring-1 ring-white/30 transition-colors hover:ring-white"
                >
                  Demo buchen
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <HomeSeoLinks content={homeDe.seo} market={market} />
    </main>
  );
}
