import type { TableRowKey } from "@/app/site/content/comparisons/types";

/**
 * Geprüfte Angaben zu Wettbewerbern für die Vergleichs- und Alternativen-Seiten.
 *
 * Regeln (vergleichende Werbung muss in DE und AT objektiv und nachprüfbar sein):
 * - Jede Angabe stammt von der offiziellen Website / Hilfeseite des Anbieters (`sourceUrl`).
 * - `checkedAt` = Datum der Prüfung. Vor größeren Änderungen an den Seiten neu prüfen.
 * - Was nicht belegt ist, wird NICHT eingetragen (Tabelle zeigt dann „laut Website nicht angegeben“).
 *   Nie behaupten, ein Anbieter könne etwas nicht, wenn es nicht belegt ist.
 * - Keine Logos/Screenshots der Wettbewerber, nur Namen.
 * - Preise netto, wie auf der Website angegeben.
 */

export const NOT_STATED = "laut Website nicht angegeben";

export type SourcedFact = {
  value: string;
  sourceUrl: string;
  checkedAt: string;
};

export type Competitor = {
  id: string;
  name: string;
  website: string;
  checkedAt: string;
  /** Werte für den Schnellvergleich (fehlend = nicht belegt) */
  table: Partial<Record<TableRowKey, SourcedFact>>;
  /** Weitere belegte Angaben, die im Fließtext genutzt werden */
  facts: Partial<Record<FactKey, SourcedFact>>;
  /** Stärken laut eigener Website des Anbieters */
  strengths: SourcedFact[];
};

export type FactKey =
  | "herkunft"
  | "geschaeftsmodell"
  | "vertragslaufzeit"
  | "datenschutz"
  | "multiStandort"
  | "marktplatz"
  | "datenuebernahme"
  | "marketing"
  | "zahlungen"
  | "app"
  | "einrichtung"
  | "formulare"
  | "doku"
  | "kasseAT"
  | "kasseDE";

const D = "2026-12-14";
const f = (value: string, sourceUrl: string, checkedAt = D): SourcedFact => ({ value, sourceUrl, checkedAt });

/* ------------------------------------------------------------------ Shore */
const SHORE_PRICES = "https://www.shore.com/de/preise";
const SHORE_BOOKING = "https://www.shore.com/de/buchungssystem/online-terminbuchung";
const SHORE_KOSMETIK = "https://www.shore.com/de/branchen/kosmetikstudio-software";
const SHORE_CRM = "https://www.shore.com/de/buchungssystem/kundenmanagement-software";

const shore: Competitor = {
  id: "shore",
  name: "Shore",
  website: "https://www.shore.com/de",
  checkedAt: D,
  table: {
    zielgruppe: f("Viele Branchen, u. a. Friseure, Kosmetik, Spa/Wellness, Gesundheit, Handel", "https://www.shore.com/de"),
    termine: f("Online-Kalender mit Mitarbeiter- und Ressourcenplanung (Räume, Geräte); Online-Buchung über Website, Google, Instagram, Facebook", SHORE_BOOKING),
    doku: f("Kundenprofile mit Notizen, Behandlungshistorie, Vorher-Nachher-Fotos und eigenen Feldern (z. B. Allergien); Anamnese-/Einwilligungsformulare mit Unterschrift laut Website nicht angegeben", SHORE_KOSMETIK),
    kasse: f("DE: Shore Kasse mit Cloud-TSE (+9 €/Monat); AT: RKSV über fiskaltrust", "https://www.shore.com/de/kassensystem"),
    erinnerungen: f("E-Mail, SMS (0,10 € pro SMS) und WhatsApp über Superchat-Integration", "https://help.shore.com/en/sms-reminders-notifications"),
    integrationen: f("Google (Suche, Maps, Kalender), Instagram, Facebook, PayPal, DATEV, Superchat; Kartenzahlung max. 1,35 %", SHORE_PRICES),
    provision: f("Keine Provision auf Buchungen; eigener Marktplatz nicht genannt", SHORE_BOOKING),
    preis: f("Booking 49,90 €, Booking + Marketing 69,90 €, Kasse 49,90 €, All-in-One 119,90 €/Monat netto; in den ersten 12 Monaten rabattiert (z. B. Booking 39,90 €); Preise je nach Laufzeit", SHORE_PRICES),
    test: f("14 Tage kostenlos, ohne Zahlungsdaten", SHORE_PRICES),
    support: f("Telefon, E-Mail, Help Center; Import von Kundenlisten mit Hilfe des Teams", SHORE_KOSMETIK),
  },
  facts: {
    herkunft: f("Shore GmbH, München (Deutschland)", "https://www.shore.com/de/legal/impressum"),
    vertragslaufzeit: f("Monatlich: 1 Monat Grundlaufzeit, 14 Tage Kündigungsfrist; jährlich: 12 Monate, 1 Monat Frist zum Laufzeitende; automatische Verlängerung", "https://help.shore.com/en/frequently-asked-questions-about-your-shore-contract"),
    datenschutz: f("Zertifizierte Server in Frankfurt am Main, AVV in der Software, DSGVO", "https://www.shore.com/de"),
    datenuebernahme: f("Import per Excel/CSV mit Hilfe des Teams; Export aller Daten mit einem Klick", SHORE_CRM),
    marketing: f("E-Mail-Marketing, Google-Bewertungen, Geburtstagserinnerungen (Booking + Marketing); Website als Zusatz 65 €/Monat; Gutscheine in Kasse+", SHORE_PRICES),
    kasseAT: f("RKSV über fiskaltrust (Cloudcashbox), Registrierung bei FinanzOnline laut Hilfe-Center", "https://help.shore.com/en/registrierkassenverordnung-rksv-in-shore-pos-schritt-f%C3%BCr-schritt-anleitung"),
    app: f("Browser, iOS-App, Kassen-App für iPad, Kasse auch am PC", SHORE_PRICES),
  },
  strengths: [
    f("Buchung, Kasse (TSE/RKSV) und Marketing aus einer Hand", SHORE_PRICES),
    f("Feste Monatspreise ohne Provision", SHORE_BOOKING),
    f("Ressourcenplanung für Räume und Geräte", SHORE_BOOKING),
    f("Marketing-Funktionen wie E-Mail-Kampagnen und Google-Bewertungen", SHORE_PRICES),
    f("Datenexport mit einem Klick, Import-Hilfe beim Wechsel", SHORE_CRM),
  ],
};

/* ----------------------------------------------------------- studiolution */
const SL_PRICES = "https://www.studiolution.com/preise/";
const SL_FEATURES = "https://www.studiolution.com/alle-features/";
const SL_BOOKING = "https://www.studiolution.com/online-terminbuchung/";

const studiolution: Competitor = {
  id: "studiolution",
  name: "studiolution",
  website: "https://www.studiolution.com",
  checkedAt: D,
  table: {
    zielgruppe: f("Friseure, Kosmetik-, Nagelstudios, Barbershops, Hundesalons, Physiotherapie", "https://www.studiolution.com"),
    termine: f("Digitales Terminbuch mit Mitarbeitern und Ressourcen (Räume, Kabinen, Geräte), Online-Buchung inkl. Google-Buchung, Warteliste", SL_FEATURES),
    doku: f("Kundenkartei mit Historie, Notizen, Dateien und Vorher-Nachher-Bildern; individuelle Fragebögen; digitale Unterschrift laut Website nicht angegeben", "https://www.studiolution.com/kundenverwaltung/"),
    kasse: f("DE: Kasse mit fiskaly-TSE (6,95 €/Monat), DSFinV-K; AT-RKSV laut Website nicht angegeben", "https://www.studiolution.com/kasse/"),
    erinnerungen: f("SMS-Erinnerungen (2,50 €/Monat + 0,07 € pro SMS), E-Mail-Bestätigungen", SL_PRICES),
    integrationen: f("Google-Buchung, DATEV-/Excel-Export, studiolution Pay (EC-Terminal, Online-Zahlung; laut Hilfe nicht in AT/CH)", SL_FEATURES),
    provision: f("Keine Provision pro Buchung; eigener Marktplatz studiobookr.com", SL_BOOKING),
    preis: f("Termine ab 22,95 €/Monat (jährlich) bzw. 27,95 € (monatlich), mit Kasse ab 32,95 € / 37,95 € für 1 Mitarbeiter; +2,95 € je weiterem Mitarbeiter, Flatrate ab 8; netto", SL_PRICES),
    test: f("30 Tage kostenlos, ohne Kreditkarte, ohne automatische Verlängerung", SL_PRICES),
    support: f("Telefon und E-Mail; Einrichtung, Datenimport und Online-Schulungen kostenlos", SL_PRICES),
  },
  facts: {
    herkunft: f("Head-on Solutions GmbH, Nürnberg (Deutschland)", "https://www.studiolution.com/impressum/"),
    vertragslaufzeit: f("Monatstarif jederzeit kündbar, Jahrestarif 12 Monate", SL_PRICES),
    multiStandort: f("Filialmanager: ein Login für alle Filialen, im Preis enthalten", SL_FEATURES),
    marktplatz: f("Eigener Marktplatz studiobookr.com", SL_BOOKING),
    datenschutz: f("Server in einem Rechenzentrum in Deutschland", "https://www.studiolution.com/faqs/"),
    datenuebernahme: f("Kostenloser Datenimport aus Excel/CSV des Altsystems", "https://www.studiolution.com/kundenverwaltung/"),
    marketing: f("E-Mail- und SMS-Kampagnen, Gutscheine mit Designer, Rabattcodes, Online-Gutscheinshop", SL_FEATURES),
    zahlungen: f("studiolution Pay ist laut Hilfe aktuell nicht in der Schweiz oder Österreich erhältlich", "https://www.studiolution.com/hilfe/studiolution-pay-aktivieren/"),
  },
  strengths: [
    f("Günstiger Einstieg, Preis nach Mitarbeiterzahl, Flatrate ab 8 Mitarbeitern", SL_PRICES),
    f("Keine Einrichtungsgebühr, kostenloser Datenimport, 30 Tage Test", SL_PRICES),
    f("Filialmanager für mehrere Standorte inklusive", SL_FEATURES),
    f("Eigener Marktplatz studiobookr.com ohne Provision", SL_BOOKING),
    f("Eigenes Zahlungsterminal in Deutschland", "https://www.studiolution.com/hilfe/studiolution-pay-aktivieren/"),
  ],
};

/* ---------------------------------------------------------- ready2order */
const R2O_PRICES = "https://ready2order.com/at/preise/";
const R2O_KOSMETIK = "https://ready2order.com/at/registrierkasse-kosmetik/";

const ready2order: Competitor = {
  id: "ready2order",
  name: "ready2order",
  website: "https://ready2order.com/at/",
  checkedAt: D,
  table: {
    zielgruppe: f("Registrierkasse für Gastronomie, Handel und Dienstleistung, eigene Seiten u. a. für Kosmetik und Friseur", "https://ready2order.com/at/"),
    termine: f("Eigene Online-Terminbuchung nicht beschrieben; Terminsoftware laut FAQ über API anbindbar", "https://ready2order.com/at/registrierkasse-dienstleistung/"),
    doku: f("Kundenverwaltung mit Kaufhistorie, Gutscheinen, Kundengruppen; Notizfeld z. B. für Hauttyp und Allergien", R2O_KOSMETIK),
    kasse: f("AT: RKSV mit Cloud-Signatur, FinanzOnline-Anmeldung als Service (69 €), DEP-Export; eigene DE-Version", "https://ready2order.com/at/registrierkassenpflicht/"),
    integrationen: f("Integrations-Marktplatz, API, Kartenzahlung readyPay", "https://ready2order.com/at/"),
    preis: f("35,90 €/Monat pro Kassengerät (Jahresabo 430,80 €/Jahr) + Signaturzertifikat 12 €/Monat + Aktivierung 99 € einmalig; netto, Hardware extra", R2O_PRICES),
    support: f("Telefonsupport täglich 8–22 Uhr, KI-Assistent", "https://ready2order.com/at/"),
  },
  facts: {
    herkunft: f("ready2order GmbH, Wien (Österreich)", "https://ready2order.com/at/impressum/"),
    einrichtung: f("Aktivierung 99 € einmalig; optional Online-Schulung 199 € oder Online-Einrichtung 349 €", R2O_PRICES),
    kasseAT: f("DEP-Export im Admin-Bereich; Jahresbelegprüfung als Service 70 €/Jahr", R2O_PRICES),
  },
  strengths: [
    f("Österreichischer Kassenanbieter mit RKSV-Cloud-Signatur", "https://ready2order.com/at/registrierkassenpflicht/"),
    f("Breite Hardware-Auswahl und Apps für Android, iOS, macOS, Windows", R2O_KOSMETIK),
    f("Telefonsupport täglich bis 22 Uhr", "https://ready2order.com/at/"),
    f("Gutscheinfunktion und Kundenprofile mit Notizfeld", R2O_KOSMETIK),
  ],
};

/* ------------------------------------------------------- ETRON onRetail */
const ETRON_PRICES = "https://www.etron.at/preise/";
const ETRON_KOSMETIK = "https://www.etron.at/kassensysteme-kosmetik/";

const etron: Competitor = {
  id: "etron",
  name: "ETRON onRetail",
  website: "https://www.etron.at/",
  checkedAt: D,
  table: {
    zielgruppe: f("Kassensysteme für Handel, Friseure, Kosmetik & Beauty, Dienstleister, Filialisten", "https://www.etron.at/branchen/"),
    termine: f("Online-Terminbuchung über Partner cituro, Termine werden zur Abrechnung in die Kasse übernommen (Paket Style Pro Booking)", "https://www.etron.at/integrationen/online-terminbuchung/"),
    doku: f("Digitale Kundenkartei mit Kauf- und Leistungshistorie, Notizen zu Vorlieben", ETRON_KOSMETIK),
    kasse: f("AT: RKSV-konform, Fiskalisierung 124 € pro Kasse und Jahr inkl. Jahresbeleg, FinanzOnline-Meldungen automatisiert", ETRON_PRICES),
    preis: f("Kasse Start ab 19,80 €/Monat (Android), Kasse Pro ab 48 €, Style Pro Booking ab 75 €/Monat je nach Laufzeit; Onboarding 99 € einmalig; netto", ETRON_PRICES),
    support: f("Persönliche Beratung, Installation und Schulung vor Ort; Telefonsupport", "https://www.etron.at/"),
  },
  facts: {
    herkunft: f("ETRON Softwareentwicklungs- und Vertriebs GmbH, Wien (Österreich)", "https://www.etron.at/"),
  },
  strengths: [
    f("Branchenpakete für Friseur und Kosmetik inkl. Online-Terminbuchung über cituro", ETRON_KOSMETIK),
    f("Starke Warenwirtschaft, Onlineshop und Filialfähigkeit", ETRON_PRICES),
    f("Installation und Schulung vor Ort", "https://www.etron.at/"),
  ],
};

/* ----------------------------------------------------------- Pocketbill */
const PB_PRICES = "https://pocketbill.at/preise/";

const pocketbill: Competitor = {
  id: "pocketbill",
  name: "Pocketbill",
  website: "https://www.pocketbill.at/",
  checkedAt: D,
  table: {
    zielgruppe: f("Registrierkasse für Gesundheitsberufe und Dienstleister, u. a. Kosmetik und Nagelstudios", "https://www.pocketbill.at/"),
    termine: f("Interner Terminkalender im Paket Erweitert; Online-Selbstbuchung laut Website nicht angegeben", "https://pocketbill.at/funktionen/"),
    doku: f("Kundenkartei, Belege und Auswertungen in einem System", "https://www.pocketbill.at/"),
    kasse: f("AT: RKSV, FinanzOnline-Anmeldung inklusive, Datenerfassungsprotokoll läuft automatisch mit", "https://www.pocketbill.at/"),
    erinnerungen: f("SMS-Terminerinnerungen, 100 SMS/Monat im Paket Erweitert", PB_PRICES),
    preis: f("Basic 9 €, Komplett 18 €, Erweitert (mit Terminkalender) 27 €/Monat; Sicherheitszertifikat 150 € für 5 Jahre; netto", PB_PRICES),
    test: f("30 Tage gratis, ohne Zahlungsdaten", "https://pocketbill.at/registrierkasse-nagelstudios-kosmetikerinnen-beautysalon/"),
    support: f("Chat und E-Mail, kein Telefonsupport", PB_PRICES),
  },
  facts: {
    herkunft: f("Wien (Österreich)", "https://www.pocketbill.at/"),
  },
  strengths: [
    f("Sehr günstiger Einstieg ab 9 € netto im Monat", PB_PRICES),
    f("FinanzOnline-Anmeldung inklusive", "https://www.pocketbill.at/"),
    f("30 Tage Test ohne Zahlungsdaten", "https://pocketbill.at/registrierkasse-nagelstudios-kosmetikerinnen-beautysalon/"),
  ],
};

/* --------------------------------------------------------------- offisy */
const OFFISY_STUDIO = "https://offisy.at/studio/";

const offisy: Competitor = {
  id: "offisy",
  name: "offisy",
  website: "https://www.offisy.at/",
  checkedAt: D,
  table: {
    zielgruppe: f("offisy STUDIO: Kosmetik, Visagistik, Friseur, Fotograf; daneben Produkte für Therapeuten und Wahlärzte", "https://www.offisy.at/"),
    termine: f("Online-Terminbuchung 24/7, Standort-, Team- und Kooperationskalender (STUDIO)", OFFISY_STUDIO),
    doku: f("Kundenakte mit Dokumenten-Upload, Dokumentations-App", OFFISY_STUDIO),
    kasse: f("AT: RKSV-konforme Registrierkasse mit automatischer Jahresbelegsübermittlung; nur mit Sicherheitszertifikat und RKSV-Paket", "https://offisy.at/online-registrierkasse/"),
    erinnerungen: f("Automatische Terminbestätigung und -erinnerung; SMS als Zusatzmodul", OFFISY_STUDIO),
    preis: f("STUDIO ab 24,90 €/Monat + Servicegebühr ab 49,90 €/Jahr; Kasse ab 7,90 €/Monat; RKSV-Paket-Preis nicht angegeben; netto", "https://offisy.at/preise/"),
    support: f("Telefonische Betreuung, kostenlose Onboarding-Beratung und Schulung", "https://www.offisy.at/"),
  },
  facts: {
    herkunft: f("Offisy GmbH, Linz (Österreich)", "https://www.offisy.at/"),
  },
  strengths: [
    f("Österreichischer Anbieter mit Termin-, Kunden- und Kassenverwaltung in einem (STUDIO)", OFFISY_STUDIO),
    f("Online-Terminbuchung mit automatischer Bestätigung und Erinnerung", OFFISY_STUDIO),
    f("Persönlicher Telefonsupport und kostenlose Schulung", "https://www.offisy.at/"),
  ],
};

/* ------------------------------------------------------------- Salonkee */
const SK_PRICES = "https://salonkee.com/pro/en/pricing/";
const SK_BEAUTY = "https://salonkee.com/pro/en/beauty-salons-and-spas/";

const salonkee: Competitor = {
  id: "salonkee",
  name: "Salonkee",
  website: "https://salonkee.com/pro/en/",
  checkedAt: D,
  table: {
    zielgruppe: f("Friseure, Beauty-Salons & Spas, Kosmetik- und Nagelstudios, Barbershops (BE, NL, LU, DE, AT, CH, FR)", SK_BEAUTY),
    termine: f("Kalender mit Mitarbeiterplänen, Online-Buchung 24/7, Google-Buchung, Buchung über die Salonkee-Plattform; Anzahlungen nach Kundengruppe", SK_BEAUTY),
    doku: f("Kundenprofil mit Formularantworten und Vorher-Nachher-Fotos; eigene Behandlungsformulare und digitale Einwilligungsformulare", SK_BEAUTY),
    kasse: f("DE: Kasse ab SMART mit TSE (fiskaly), DSFinV-K, Elster-Meldung; RKSV für AT auf der AT-Kassenseite nicht erwähnt", "https://salonkee.com/pro/de-AT/kassensystem-friseur/"),
    erinnerungen: f("Automatische SMS-Erinnerungen", SK_BEAUTY),
    integrationen: f("Google „Book online“, fiskaly (TSE), Salonkee Payments (35 €/Monat) mit Terminal und Tap to Pay", SK_PRICES),
    provision: f("„0 % Provision“ auf Neukunden, die der Salon selbst gewinnt; eigener Marktplatz salonkee.at/.de mit Kunden-App – Konditionen für Marktplatz-Buchungen laut Website nicht angegeben", "https://salonkee.com/pro/en/blog-post/salon-management-software-europe-2026/"),
    preis: f("GO 59 €, SMART (mit Kasse) 89 €, PRO (mit Multi-Standort) 119 € pro Monat in DE/AT/BE; Netto/Brutto und Laufzeit laut Website nicht angegeben", SK_PRICES),
    support: f("Mehrsprachig per Chat, E-Mail, Telefon; 2–4 h Schulung, Datenübernahme durch das Team", SK_BEAUTY),
  },
  facts: {
    herkunft: f("Salonkee S.A., Luxemburg, gegründet 2017", "https://salonkee.com/pro/en/why-salonkee/"),
    marktplatz: f("Konsumentenplattform salonkee.at / salonkee.de mit Suche nach Kategorie und Stadt", "https://salonkee.at"),
    multiStandort: f("Mehrere Standorte auf einer Plattform (Paket PRO)", SK_BEAUTY),
    marketing: f("E-Mail- und SMS-Kampagnen, Gutscheine, Abos, Promo-Codes, Treuepunkte; Website-Builder als Add-on", SK_PRICES),
    datenuebernahme: f("Team übernimmt Kundendaten, Leistungen und Produktbestand", SK_BEAUTY),
  },
  strengths: [
    f("Eigener Endkunden-Marktplatz in AT/DE/Benelux/CH mit Kunden-App", "https://salonkee.at"),
    f("Behandlungsformulare, digitale Einwilligungen und Vorher-Nachher-Fotos", SK_BEAUTY),
    f("Mehrere Standorte auf einer Plattform (PRO)", SK_BEAUTY),
    f("Lokaler, mehrsprachiger Support mit Onboarding und Datenübernahme", SK_BEAUTY),
    f("Treuepunkte, Abos, Gutscheine", SK_PRICES),
  ],
};

/* ------------------------------------------------------------ Treatwell */
const TW_PRICES = "https://www.treatwell.de/partners/preise/";
const TW_SOFTWARE = "https://www.treatwell.de/partners/losungen/salonmanagement-software/";

const treatwell: Competitor = {
  id: "treatwell",
  name: "Treatwell",
  website: "https://www.treatwell.de/partners/",
  checkedAt: D,
  table: {
    zielgruppe: f("Friseur, Barber, Nagelstudio, Massage, Haarentfernung, Wellness & Spa, Hautpflege, ästhetische Behandlungen", "https://www.treatwell.de/partners/"),
    termine: f("Digitaler Kalender, unbegrenzt Teammitglieder, Dienstpläne, Warteliste; Buchung über Marktplatz, eigene Website, Instagram, Facebook, Google", TW_SOFTWARE),
    doku: f("Kundenhistorie mit Vorlieben, Allergien, DSGVO-Einwilligungen, Notizen; Beratungsbögen versenden; Fotos und digitale Unterschrift laut Website nicht angegeben", TW_SOFTWARE),
    kasse: f("DE: Kasse im Tarif Advanced mit fiskaly-Cloud-TSE (7,50 € TSE-Gebühr); RKSV für AT laut Website nicht angegeben", "https://www.treatwell.de/partners/inspiration/blog/kassensystem-fuer-salons/"),
    erinnerungen: f("Unbegrenzte E-Mail-Erinnerungen; Wiederbuchungs-Erinnerungen per SMS über Nachrichten-Guthaben", TW_PRICES),
    integrationen: f("Google-Unternehmensprofil, Social-Media-Buchungsbuttons; Treatwell Pay (Stripe): Kartenleser 0,79 % + 0,20 €, online 2 %", "https://www.treatwell.at/partners/loesungen/zahlungen/"),
    provision: f("Provision auf Marktplatz-Neukunden (Höhe je nach Standort, in der individuellen Partnervereinbarung); Folgebuchungen über den Marktplatz 0 %; Buchungen über eigene Kanäle provisionsfrei", TW_PRICES),
    preis: f("Starter 39 €, Advanced (mit Kasse) 49 € pro Monat + 7,50 € TSE-Gebühr; zzgl. MwSt.; jährliche Zahlung günstiger", TW_PRICES),
    support: f("Help Center, Rückruf innerhalb von 48 Stunden; Import von Kundendaten durch Treatwell", "https://www.treatwell.de/partners/"),
  },
  facts: {
    herkunft: f("Vertragspartner Treatwell DACH GmbH, Berlin; Niederlassungen Wien und Zürich", "https://www.treatwell.de/info/vertragsbestimmungen/"),
    geschaeftsmodell: f("Abo (Treatwell Connect) + Provision auf Marktplatz-Neukunden + Gebühren auf Online-Zahlungen", TW_PRICES),
    vertragslaufzeit: f("Monatlich kündbar oder jährlich; Kündigung durch den Salon mit 30 Tagen Frist", "https://www.treatwell.de/info/vertragsbestimmungen/"),
    marktplatz: f("Treatwell-Marktplatz; laut eigener Angabe über 150.000 Salons in Europa", "https://www.treatwell.de/partners/"),
    multiStandort: f("Zwischen mehreren Standorten wechseln", TW_SOFTWARE),
    marketing: f("Marktplatz-Profil, Last-Minute-Rabatte, Wiederbuchungs-Einladungen, automatische Bewertungsanfragen, Gutscheinverkauf", TW_SOFTWARE),
    app: f("Treatwell Connect App für iOS und Android", "https://www.treatwell.de/partners/"),
    datenuebernahme: f("Import von Kundendaten aus alten Systemen durch Treatwell-Betreuer", TW_PRICES),
  },
  strengths: [
    f("Großer europäischer Marktplatz für Neukunden", "https://www.treatwell.de/partners/"),
    f("Provision nur auf Neukunden, Folgebuchungen über den Marktplatz 0 %", TW_PRICES),
    f("Unbegrenzt Teammitglieder ohne Aufpreis", TW_SOFTWARE),
    f("Kasse mit Cloud-TSE (DE), Kartenzahlung und Tap to Pay", "https://www.treatwell.at/partners/loesungen/zahlungen/"),
    f("Apps für iOS und Android", "https://www.treatwell.de/partners/"),
  ],
};

/* --------------------------------------------------------------- Fresha */
const FR_PRICES = "https://www.fresha.com/de/pricing";
const FR_HOME = "https://www.fresha.com/de/for-business";

const fresha: Competitor = {
  id: "fresha",
  name: "Fresha",
  website: FR_HOME,
  checkedAt: D,
  table: {
    zielgruppe: f("Friseure, Barbershops, Nagelstudios, Spas, medizinische Spas, Massage, Fitness, Physiotherapie, Tattoo u. a.", FR_HOME),
    termine: f("Kalender mit Teamspalten, Ressourcen, Gruppenbuchungen, Warteliste, Dienstplanung; Buchung über Marktplatz, Website, Google, Social Media", FR_PRICES),
    doku: f("Kundenformulare mit Unterschrift von Kundin und Mitarbeiter, Sperre nach Unterschrift; Fotodokumentation laut Website nicht angegeben", "https://www.fresha.com/help-center/knowledge-base/clients/102283-complete-and-sign-forms"),
    kasse: f("Kasse (POS) und Kassenbuch vorhanden; TSE (DE) und RKSV (AT) auf den offiziellen Seiten nicht erwähnt", "https://www.fresha.com/help-center/knowledge-base/sales/104061-manage-your-register"),
    erinnerungen: f("E-Mail und App-Benachrichtigungen unbegrenzt; SMS/WhatsApp 20 frei pro Monat, danach 0,11 € pro SMS bzw. 0,11–0,22 € pro WhatsApp", FR_PRICES),
    integrationen: f("Fresha Payments 1,29 % + 0,20 €, Terminal ab 7,95 €/Monat; Xero (Add-on), Google, Meta-Pixel", FR_PRICES),
    provision: f("Marktplatz mit Kunden-App; Neukundengebühr auf die erste Marktplatz-Buchung gilt laut Hilfe-Center nur in bestimmten Ländern (u. a. Schweiz, nicht DE/AT)", "https://www.fresha.com/help-center/knowledge-base/billing-and-fees/101357-marketplace-new-client-fees"),
    preis: f("Selbstständig 12,95 €/Monat, Team 8,95 € pro buchbarem Teammitglied und Monat, exkl. MwSt.; kostenpflichtige Add-ons", FR_PRICES),
    test: f("7 Tage kostenlos, ohne Kreditkarte; keine Mindestlaufzeit", FR_PRICES),
    support: f("E-Mail, Chat, Telefon nur im Team-Plan; Supportsprache Deutsch laut Website nicht angegeben", FR_PRICES),
  },
  facts: {
    herkunft: f("Fresha.com SV Ltd, Vereinigtes Königreich", "https://terms.fresha.com/terms-use"),
    marktplatz: f("Fresha-Marktplatz und Kunden-App, laut eigener Angabe 130.000+ Partnerbetriebe in 120+ Ländern", FR_HOME),
    vertragslaufzeit: f("Keine Mindestlaufzeit, monatlich kündbar", FR_PRICES),
    datenschutz: f("Unterauftragsverarbeiter u. a. AWS, Snowflake, Google (USA) mit Standardvertragsklauseln; Data Protection Addendum vorhanden", "https://terms.fresha.com/sub-processors"),
    multiStandort: f("Mehrere Standorte im Team-Plan, Enterprise ab 20 Teammitgliedern", FR_PRICES),
    marketing: f("Automatisierte Kampagnen, Marketing-E-Mails und -SMS, Bewertungen, Gutscheine, Mitgliedschaften", FR_PRICES),
    datenuebernahme: f("Kostenpflichtige Migrationspakete für größere Partner", FR_PRICES),
  },
  strengths: [
    f("Sehr günstiger Einstieg, Abrechnung pro buchbarem Teammitglied", FR_PRICES),
    f("Großer internationaler Marktplatz und Kunden-App", FR_HOME),
    f("Keine Mindestlaufzeit, Test ohne Kreditkarte", FR_PRICES),
    f("Breiter Funktionsumfang inkl. Formulare mit Unterschrift, Lager, Mitgliedschaften", FR_PRICES),
    f("Günstige Zahlungsgebühren und eigenes Terminal", FR_PRICES),
  ],
};

/* -------------------------------------------------------------- Phorest */
const PH_HOME = "https://www.phorest.com/de/";
const PH_PRICES = "https://www.phorest.com/de/preise/";

const phorest: Competitor = {
  id: "phorest",
  name: "Phorest",
  website: PH_HOME,
  checkedAt: D,
  table: {
    zielgruppe: f("Premium-Salons: Friseure, Kosmetikinstitute, Nagelstudios, Spa, ästhetische Medizin, Filialunternehmen", PH_HOME),
    termine: f("Kalender & Buchungen, Personalverwaltung; Online-Buchung über Website, eigene Salon-App, Social Media", PH_HOME),
    doku: f("Digitale Kundenformulare ab Paket Power; Add-on „Premium Documentation“ mit Bildspeicher, Vorher-Nachher-Vergleich, Face Mapping", PH_PRICES),
    kasse: f("DE: Cloud-TSE, Finanzamt-Meldung übernimmt Phorest; AT: RKSV über fiskaltrust inkl. FinanzOnline-Meldungen", "https://www.phorest.com/de/tse/"),
    erinnerungen: f("Automatisierte SMS und E-Mails (Bestätigung, Erinnerung, No-Show-Nachfass, Bewertungsanfrage)", PH_HOME),
    integrationen: f("PhorestPay (Kartenterminal), Online-Shop, Online-Gutscheine; weitere Integrationen laut Website nicht angegeben", PH_HOME),
    provision: f("Kein Marktplatz beschrieben; eigene Salon-App und Online-Buchung", PH_HOME),
    preis: f("Nur auf Anfrage (Pakete Kickstart, Power, Power+)", PH_PRICES),
    test: f("Keine kostenlose Testphase, nur Demo", PH_PRICES),
    support: f("Deutschsprachig per Telefon und E-Mail, Help Center, Academy; kostenloser Datenumzug", PH_HOME),
  },
  facts: {
    herkunft: f("Irland, gegründet 2003; deutsche Präsenz", PH_HOME),
    datenschutz: f("Hosting bei AWS in der EU (Dublin), DSGVO, AVV verfügbar", "https://support.phorest.com/hc/de/articles/20235381093010-Fragen-und-Antworten-rund-um-die-Datenverarbeitung"),
    multiStandort: f("Ausdrücklich für Filialunternehmen", PH_HOME),
    marketing: f("Werbemanager für Social Ads, Lead Management, Bewertungsmanagement, Treueprogramm, eigene Salon-App", PH_HOME),
    datenuebernahme: f("Kostenloser Datenumzug, individuelle Einrichtung und Einarbeitung", PH_HOME),
    kasseAT: f("RKSV über fiskaltrust: Online-Signatur, POS-Archiv, FinanzOnline-Meldungen", "https://support.phorest.com/hc/de/articles/14023568343442-Was-bietet-dir-das-All-in-One-Paket-von-Fiskaltrust-nur-f%C3%BCr-%C3%B6sterreichische-Kunden"),
  },
  strengths: [
    f("All-in-One für Premium-Salons und Filialbetriebe inkl. ästhetischer Medizin", PH_HOME),
    f("Starkes Marketing: Werbemanager, Leads, Treueprogramm, eigene App", PH_HOME),
    f("Kasse für DE (Cloud-TSE) und AT (RKSV)", "https://www.phorest.com/de/tse/"),
    f("Kostenloser Datenumzug und deutschsprachiger Support", PH_HOME),
  ],
};

/* ------------------------------------------------------------ Beautinda */
const BT_PRICES = "https://partner.beautinda.de/preise";
const BT_KOSMETIK = "https://partner.beautinda.de/software/salonsoftware-kosmetikstudio";

const beautinda: Competitor = {
  id: "beautinda",
  name: "Beautinda",
  website: "https://partner.beautinda.de/",
  checkedAt: D,
  table: {
    zielgruppe: f("Beauty, Friseur, Barber, Nails, Lash & Brow, Tattoo, Massage, medizinische Ästhetik (DE/AT/CH)", "https://partner.beautinda.de/"),
    termine: f("Online-Buchung 24/7 (auch im Free-Plan), Teamkalender und Warteliste ab Pro, Marktplatz-Listing", BT_PRICES),
    doku: f("Vorher-Nachher-Bilder und Dokumente in der Kundenakte (Pro); Anamnese und Einverständnis digital unterschreiben (VIP)", BT_KOSMETIK),
    kasse: f("DE: Kasse mit TSE im VIP-Plan (+9 €/Monat); AT: laut eigenem Blog liegt die RKSV-Genehmigung derzeit nicht vor", "https://partner.beautinda.de/blog/salonsoftware-oesterreich-rksv"),
    erinnerungen: f("E-Mail und SMS, bis zu zwei pro Termin (ab Pro); SMS nach Nutzung", BT_KOSMETIK),
    integrationen: f("DATEV-Export; Online-Zahlungen, Anzahlungen, Klarna, PayPal, Tap to Pay", BT_PRICES),
    provision: f("Laut Anbieter 0 % Provision, auch auf Marktplatz-Neukunden; eigener Marktplatz beautinda.de/.at/.ch", "https://partner.beautinda.de/blog/nimmt-beautinda-provision-gebuehren"),
    preis: f("Free 0 €, Pro 19,90 €, VIP 39,90 € pro Monat netto; TSE +9 €/Monat", BT_PRICES),
    test: f("7 Tage für Pro und VIP; Free-Plan dauerhaft kostenlos", BT_PRICES),
    support: f("Deutschsprachiger WhatsApp-Support 7 Tage die Woche, Webinare, Hilfe-Center", "https://partner.beautinda.de/"),
  },
  facts: {
    herkunft: f("Beautinda GmbH, Essen (Deutschland)", "https://www.beautinda.de/impressum"),
    datenschutz: f("Serverstandort Frankfurt, DSGVO", "https://partner.beautinda.de/"),
    marktplatz: f("Endkunden-Marktplatz beautinda.de/.at/.ch", "https://www.beautinda.de/"),
    marketing: f("Bewertungen, Gutscheine, Newsletter (VIP), Growth+-Marketing-Suite 99 €/Monat, Website-Add-on", BT_PRICES),
  },
  strengths: [
    f("Dauerhaft kostenloser Einstiegsplan", BT_PRICES),
    f("Marktplatz und Software aus einer Hand, 0 % Provision laut Anbieter", "https://partner.beautinda.de/blog/nimmt-beautinda-provision-gebuehren"),
    f("Digitale Formulare mit Unterschrift und Vorher-Nachher-Bilder", BT_KOSMETIK),
    f("Server in Frankfurt, WhatsApp-Support 7 Tage die Woche", "https://partner.beautinda.de/"),
    f("Starker Marketing-Fokus", BT_PRICES),
  ],
};

/* --------------------------------------------------------------- Timely */
const TM_PRICES = "https://www.gettimely.com/pricing/";

const timely: Competitor = {
  id: "timely",
  name: "Timely",
  website: "https://www.gettimely.com",
  checkedAt: D,
  table: {
    zielgruppe: f("Friseure, Beauty, Barber, Ästhetik, Nails, Tattoo, Wellness, Spa & Massage (international)", TM_PRICES),
    termine: f("Online-Kalender mit Mitarbeitern und Dienstplänen; Online-Buchung 24/7, Reserve with Google, Warteliste (ab Elevate)", TM_PRICES),
    doku: f("Kundenhistorie mit Fotos und Notizen; Timely Consult: Beratungs-/Einwilligungsformulare mit digitaler Unterschrift (ab Elevate)", "https://www.gettimely.com/features/consultation-app/"),
    kasse: f("POS mit Belegdrucker und Kassenlade; TSE (DE) und RKSV (AT) laut Website nicht erwähnt", "https://www.gettimely.com/features/hardware/"),
    erinnerungen: f("SMS (Kontingent je Paket inklusive) und E-Mail", TM_PRICES),
    integrationen: f("TimelyPay (u. a. in DE/AT/CH), Square, Tap to Pay on iPhone, Reserve with Google, Instagram/Facebook", "https://help.gettimely.com/hc/en-gb/articles/38729843269143-Supported-payment-gateways-in-Timely"),
    provision: f("Keine Neukundengebühren", TM_PRICES),
    preis: f("Region Europa: 26 / 39 / 47 USD pro Mitarbeiter und Monat (Build / Elevate / Innovate)", TM_PRICES),
    test: f("14 Tage kostenlos, ohne Kreditkarte; keine Vertragsbindung", TM_PRICES),
    support: f("Help Center und Support-Team; laut Hilfe-Center ist Timely derzeit nur auf Englisch verfügbar", "https://help.gettimely.com/hc/en-gb/articles/360060710334-Can-I-use-Timely-in-different-languages"),
  },
  facts: {
    herkunft: f("Timely Limited, 2011 in Neuseeland gegründet, heute Teil der EverCommerce-Gruppe", "https://www.gettimely.com/about-timely/"),
    datenschutz: f("Daten werden laut Datenschutzerklärung in den USA und in Australien gehostet", "https://www.gettimely.com/privacy/"),
    multiStandort: f("Beliebig viele Standorte", "https://help.gettimely.com/hc/en-gb/articles/1500002145821-How-to-add-multiple-locations"),
  },
  strengths: [
    f("Ausgereifte digitale Beratungsformulare mit Unterschrift (Timely Consult)", "https://www.gettimely.com/features/consultation-app/"),
    f("Keine Vertragsbindung, 14 Tage Test ohne Kreditkarte", TM_PRICES),
    f("SMS-Kontingent im Paket enthalten, keine Neukundengebühren", TM_PRICES),
    f("Mehrere Standorte möglich", "https://help.gettimely.com/hc/en-gb/articles/1500002145821-How-to-add-multiple-locations"),
  ],
};

/* ---------------------------------------------------------------- Pabau */
const PA_HOME = "https://pabau.com/de/";
const PA_PRICES = "https://pabau.com/de/preise/";

const pabau: Competitor = {
  id: "pabau",
  name: "Pabau",
  website: PA_HOME,
  checkedAt: D,
  table: {
    zielgruppe: f("Kliniken und Praxen: Medspa, Ästhetik, Dermatologie, Schönheitschirurgie, Laserklinik u. a.; von Einzelpraxis bis Enterprise", PA_HOME),
    termine: f("Termine nach Mitarbeitern, Räumen und Geräten; Online-Selbstbuchung, Patientenportal, Warteliste", "https://pabau.com/de/funktionen/terminplanung/"),
    doku: f("Patientenakte mit Vorher-Nachher-Fotos, Injektionen in Behandlungsdiagrammen mit Produkt, Menge, Chargennummer; 40+ Formularvorlagen, Einwilligungen je Leistung automatisch", "https://pabau.com/de/funktionen/verwaltung-von-patientenakten/"),
    kasse: f("Kasse und Pabau Pay vorhanden; TSE (DE) und RKSV (AT) laut Website nicht erwähnt", "https://pabau.com/de/funktionen/pos-terminal-kliniken/"),
    erinnerungen: f("E-Mail und SMS", "https://pabau.com/de/funktionen/terminplanung/"),
    integrationen: f("U. a. Google Calendar, Xero, Stripe, Klarna, HubSpot, WhatsApp, Zapier; offene APIs und Webhooks", PA_HOME),
    provision: f("Kein Marktplatz beschrieben; Preise pro Standort nach Nutzerzahl", PA_PRICES),
    preis: f("Keine Beträge auf der Preisseite; Tarife nach Nutzerzahl (Solo bis Enterprise), Preis per Demo/Angebot; Jahresabo bis zu 20 % günstiger", PA_PRICES),
    test: f("Keine allgemeine Testphase genannt, Demo und Produkttour", PA_PRICES),
    support: f("Live-Support, Hilfe-Center, Academy, Datenmigration durch Pabau; Supportsprache laut Website nicht angegeben", "https://pabau.com/de/kundenbetreuung-und-onboarding/"),
  },
  facts: {
    herkunft: f("Gegründet 2012 in Leicester (UK), Hauptsitz seit 2016 in Skopje (Nordmazedonien)", "https://pabau.com/de/ueber-uns/"),
    datenschutz: f("AVV nach Art. 28 DSGVO; Drittlandübertragungen mit Standardvertragsklauseln; SOC 2, ISO 27001", "https://pabau.com/de/dsgvo/"),
    multiStandort: f("Mehrere Standorte, Kalender und Teams aus einem Konto", PA_HOME),
    datenuebernahme: f("Datenmigration durch Pabau, Einrichtung meist 7–14 Arbeitstage", "https://pabau.com/de/kundenbetreuung-und-onboarding/"),
    doku: f("Für Chargen und Verfallsdaten im Lager verweist Pabau auf ein eigenes Supply-Chain-System", "https://pabau.com/de/funktionen/bestandsverwaltungssoftware-fuer-kliniken/"),
  },
  strengths: [
    f("Sehr breiter Funktionsumfang für medizinische Kliniken", PA_HOME),
    f("Injektionsdiagramme mit Produkt, Menge und Chargennummer", "https://pabau.com/de/funktionen/verwaltung-von-patientenakten/"),
    f("Mehrere Standorte mit Reporting und Berechtigungen", PA_HOME),
    f("Großes Integrationsangebot inkl. offener API", PA_HOME),
    f("Zertifizierungen SOC 2 und ISO 27001", "https://pabau.com/de/dsgvo/"),
  ],
};

/* -------------------------------------------------------------- SkinFly */
const SF_BEAUTY = "https://skinfly.de/beauty/pricing";
const SF_MED = "https://skinfly.de/medical/pricing";

const skinfly: Competitor = {
  id: "skinfly",
  name: "SkinFly",
  website: "https://skinfly.de/",
  checkedAt: D,
  table: {
    zielgruppe: f("Beauty: Kosmetik- und PMU-Studios; Medical: ästhetische Praxen, Heilpraktiker (Injectables, NiSV-Laser)", "https://skinfly.de/"),
    termine: f("Terminkalender, Online-Buchung 24/7 mit Buchungsseite, Widget, QR-Code", "https://skinfly.de/"),
    doku: f("Geführter Behandlungs-Assistent, PDF-Protokolle, Vorher-Nachher-Fotos; digitale Anamnese und Einwilligung mit Unterschrift; PMU-Farb-/Nadelarchiv, Injectables mit Face-Chart und Chargen", SF_MED),
    nisv: f("Ja, Schwerpunkt: NiSV-Wizard, NiSV-Module, digitales Gerätebuch mit STK-Erinnerungen", "https://skinfly.de/"),
    erinnerungen: f("Terminerinnerungen 24 und 2 Stunden vorher; E-Mail laut Medical-Seite", SF_BEAUTY),
    preis: f("Beauty 19 / 29 / 49 € pro Monat, Medical 49 / 89 € pro Monat (nach Modulen und Behandlerzahl)", SF_BEAUTY),
    test: f("1 Monat kostenlos, ohne Zahlungsdaten, monatlich kündbar", SF_BEAUTY),
    support: f("E-Mail-Support ohne Zusatzkosten", SF_BEAUTY),
  },
  facts: {
    herkunft: f("Deutschland („Made in Germany“)", "https://skinfly.de/impressum"),
    datenschutz: f("Server in Deutschland (Frankfurt), AVV verfügbar", SF_MED),
  },
  strengths: [
    f("Spezialisiert auf NiSV-Dokumentation inkl. Gerätebuch", "https://skinfly.de/"),
    f("PMU-Farb- und Nadelarchiv mit Chargen", SF_MED),
    f("Injectables-Doku mit Face-Chart und Chargen", SF_MED),
    f("Niedriger Einstiegspreis, 1 Monat Test", SF_BEAUTY),
  ],
};

/* ------------------------------------------------------------- Glamorph */
const GL_HOME = "https://glamorph.com/de";
const GL_PRICES = "https://glamorph.com/de/pricing";
const GL_BLOG = "https://glamorph.com/de/blog/best-apps-for-estheticians";
const GL_PRIVACY = "https://glamorph.com/privacy";

const glamorph: Competitor = {
  id: "glamorph",
  name: "Glamorph",
  website: "https://glamorph.com/de",
  checkedAt: "2026-12-22",
  table: {
    zielgruppe: f("Selbstständige Beauty-Profis, Salons und Studios", GL_HOME),
    termine: f("Terminplaner mit eigenem Kalender pro Fachkraft, eigene Online-Buchungsseite", GL_HOME),
    doku: f("Kundenkartei mit Behandlungsverlauf, Farbrezepturen und Vorher-Nachher-Fotos; Beratungsbögen mit Unterschrift und PDF", GL_HOME),
    kasse: f("Zahlungen über Stripe, SumUp oder Square; TSE (DE) und RKSV (AT) laut Website nicht erwähnt", GL_HOME),
    erinnerungen: f("E-Mail, SMS und WhatsApp, wo verfügbar; SMS und WhatsApp können extra kosten", GL_PRICES),
    integrationen: f("Stripe, SumUp und Square für Zahlungen", GL_HOME),
    preis: f("11,99 € (1 Kalender), 19,99 € (2), 23,99 € (3), 36,99 € (ab 5) pro Monat im Web", GL_PRICES),
    test: f("14 Tage im Monatstarif mit einem Kalender", GL_PRICES),
  },
  facts: {
    herkunft: f("Griechenland (Thessaloniki)", GL_PRIVACY),
    datenschutz: f("Hauptserver bei Hetzner in der EU, Dateien in Cloudflare R2, AVV verfügbar", GL_PRIVACY),
    app: f("Apps für iPhone, iPad und Android, dazu Web-App", GL_HOME),
  },
  strengths: [
    f("Sehr günstiger Einstieg", GL_PRICES),
    f("Mobile Apps für iPhone, iPad und Android", GL_HOME),
    f("Leistungspakete mit Restbehandlungen", GL_HOME),
    f("Nennt für geteilte Kabinen selbst die Raumplanung von Treatflow", GL_BLOG),
  ],
};

/* ------------------------------------------------------------- Pigmatia */
const PG_STORE = "https://apps.apple.com/de/app/pigmatia/id6771304527";

const pigmatia: Competitor = {
  id: "pigmatia",
  name: "Pigmatia",
  website: "https://pigmatia.com/de/",
  checkedAt: D,
  table: {
    zielgruppe: f("Permanent Make-up und Dermopigmentierung", "https://pigmatia.com/de/"),
    termine: f("Kalender in der iPhone-/iPad-App mit Sync zum iOS-Kalender; Online-Buchung laut Website nicht angegeben", PG_STORE),
    doku: f("Einwilligung auf dem Gerät unterschreiben (PDF), Vorher-Nachher-Vergleich, Chargen und Ablaufdaten über das Lager", PG_STORE),
    erinnerungen: f("Follow-ups (Heilungskontrolle, Nachbesserung, Auffrischung) als fertige Nachrichten zum Versenden per WhatsApp, E-Mail oder Nachrichten", "https://pigmatia.com/de/"),
    preis: f("Gratis bis 20 Kund:innen; Pro 7,99 €/Monat, Pro Studio 12,99 €/Monat (App Store)", PG_STORE),
    support: f("E-Mail-Support", "https://pigmatia.com/support/"),
  },
  facts: {
    herkunft: f("App eines Einzelentwicklers aus Italien", PG_STORE),
    datenschutz: f("Daten bleiben auf dem Gerät bzw. in privater iCloud/Dropbox", PG_STORE),
    app: f("Native App für iPhone und iPad", PG_STORE),
  },
  strengths: [
    f("Speziell für PMU und Dermopigmentierung", "https://pigmatia.com/de/"),
    f("Sehr günstig, gratis bis 20 Kund:innen", PG_STORE),
    f("Chargen- und Ablaufverfolgung im Lager", PG_STORE),
  ],
};

/* ----------------------------------------------------------- Patientify */
const PT_PRICES = "https://patientify.io/preise";
const PT_AESTH = "https://patientify.io/software-fuer-aesthetische-medizin";

const patientify: Competitor = {
  id: "patientify",
  name: "Patientify",
  website: "https://patientify.io",
  checkedAt: D,
  table: {
    zielgruppe: f("Privatärzt:innen, Heilpraktiker:innen, Therapieberufe und ästhetische Medizin; nicht für GKV-Praxen", "https://patientify.io"),
    termine: f("Kalender mit Serienterminen; Online-Buchung per Einmal-Link, optional mit Anzahlung (Pro)", PT_PRICES),
    doku: f("Fotodoku mit Bereichsmarkierungen, Vorher-Nachher-PDF, Injektionsstellen in der Historie; Online-Anamnese und Aufklärung mit Unterschrift, separates Foto-Opt-in (Pro)", PT_AESTH),
    erinnerungen: f("E-Mail in allen Tarifen; SMS mit Add-on (5 €/Monat) und 11 Cent pro SMS", PT_PRICES),
    integrationen: f("Stripe (Anzahlung, Zahlungslinks), SumUp-Terminal, Bankenschnittstelle, KI-Schnittstelle (Add-ons)", PT_PRICES),
    preis: f("Starter 39 €, Pro 79 € pro Monat netto (jede weitere Behandler:in 39 €), dazu Add-ons", PT_PRICES),
    test: f("14 Tage, ohne Kreditkarte", PT_PRICES),
    support: f("Telefon und E-Mail werktags, persönlicher Onboarding-Call, begleiteter Datenimport", "https://patientify.io"),
  },
  facts: {
    herkunft: f("KE Software GmbH, Bayern (Deutschland)", "https://patientify.io"),
    datenschutz: f("Hosting bei Hetzner in Deutschland", "https://patientify.io"),
    kasseDE: f("Abrechnung nach GOÄ/GebüH und Privatrechnung", "https://patientify.io"),
  },
  strengths: [
    f("Transparente Preise ab 39 € netto", PT_PRICES),
    f("GOÄ-/GebüH-Abrechnung für Privatpraxen", "https://patientify.io"),
    f("Hosting in Deutschland", "https://patientify.io"),
    f("Stripe-Anzahlungen und Zahlungslinks", PT_PRICES),
  ],
};

/* ---------------------------------------------------------- Clinicminds */
const CM_FACTS = "https://www.clinicminds.com/de/facts/";
const CM_PRICES = "https://www.clinicminds.com/de/pricing/";

const clinicminds: Competitor = {
  id: "clinicminds",
  name: "Clinicminds",
  website: "https://www.clinicminds.com/de/",
  checkedAt: D,
  table: {
    zielgruppe: f("Medizinisch-ästhetische Kliniken, Hauttherapie-Praxen, Laserkliniken, Klinikgruppen", CM_FACTS),
    termine: f("Kalender mit Räumen, Geräten, Personalplaner, mehreren Standorten; Online-Buchung, Anzahlungen, Warteliste", CM_PRICES),
    doku: f("Behandlungsdoku, Behandlungsskizzen, Chargennummern, Komplikationserfassung, Vorher-Nachher-Fotos; Fragebögen und Einwilligungen von zu Hause", CM_FACTS),
    kasse: f("Tagesabschluss pro Zahlungsart, DATEV-Export, GOÄ-Rechnungen; TSE/RKSV laut Website nicht erwähnt", CM_PRICES),
    erinnerungen: f("E-Mail und SMS (SMS nach Verbrauch), 40+ automatische Nachrichten", CM_PRICES),
    integrationen: f("Stripe, Mailchimp, Zapier, Kalender-Sync, Analytics; APIs kostenpflichtig", CM_FACTS),
    preis: f("Ab 160 € pro Monat (Beispiel: 1 Behandler + 5 Mitarbeitende), Angebot nach Demo; 10 % Rabatt bei Jahreszahlung", CM_PRICES),
    test: f("Nach Live-Demo eine Zeit lang kostenlos testen (Dauer nicht angegeben)", CM_PRICES),
    support: f("In-App-Chat auf Deutsch, Meetings auf Englisch; Stammdatenimport kostenlos", CM_PRICES),
  },
  facts: {
    herkunft: f("Clinicminds B.V., Amsterdam, gegründet 2013", CM_FACTS),
    datenschutz: f("Hosting bei AWS in der EU, ISO 27001", CM_FACTS),
    multiStandort: f("Mehrere Standorte und Klinikgruppen", CM_PRICES),
  },
  strengths: [
    f("Klinische Tiefe: Skizzen, Chargen, Komplikationen", CM_FACTS),
    f("Preis pro Behandler, Assistenz kostenlos", CM_PRICES),
    f("Mehrere Standorte und Klinikgruppen", CM_PRICES),
    f("EU-Hosting, ISO 27001", CM_FACTS),
  ],
};

/* ------------------------------------------------------------ Clinicore */
const CC_HOME = "https://clinicoresuite.com/";

const clinicore: Competitor = {
  id: "clinicore",
  name: "Clinicore",
  website: CC_HOME,
  checkedAt: D,
  table: {
    zielgruppe: f("Ausschließlich ästhetische Medizin (private ästhetische Ärzt:innen)", "https://clinicoresuite.com/faq/uber-clinicore"),
    termine: f("Behandler, Räume und Geräte in einer Ansicht; Online-Buchung mit Anzahlung, Google-/Apple-Kalender", CC_HOME),
    doku: f("Injektionsprotokolle auf Gesichts- und Körperdiagrammen, Vorher-Nachher-Fotos, KI-Transkription; Anamnese und Aufklärung mit elektronischer Unterschrift (MedSign)", CC_HOME),
    kasse: f("GOÄ-Rechnungen, Teilzahlungen, Export für Buchhaltung; Registrierkasse (RKSV) laut Website nicht erwähnt", "https://clinicoresuite.com/faq/abrechnung"),
    erinnerungen: f("Automatische E-Mails für Bestätigung und Erinnerung", "https://clinicoresuite.com/faq/benachrichtigungen"),
    support: f("Feste Onboarding-Ansprechperson, vollständige Migration durch Clinicore", "https://clinicoresuite.com/faq/uber-clinicore"),
  },
  facts: {
    herkunft: f("Clinicore GmbH, Leobendorf (Österreich)", "https://clinicoresuite.com/impressum"),
  },
  strengths: [
    f("Ausschließlich für ästhetische Medizin entwickelt", "https://clinicoresuite.com/faq/uber-clinicore"),
    f("Interaktive Gesichts- und Körperdiagramme für Injektionsprotokolle", CC_HOME),
    f("GOÄ-Abrechnung", "https://clinicoresuite.com/faq/abrechnung"),
    f("Vollständige Datenmigration", "https://clinicoresuite.com/faq/uber-clinicore"),
  ],
};

export const COMPETITORS = {
  timely,
  pabau,
  skinfly,
  glamorph,
  pigmatia,
  patientify,
  clinicminds,
  clinicore,
  fresha,
  phorest,
  beautinda,
  treatwell,
  salonkee,
  shore,
  studiolution,
  ready2order,
  etron,
  pocketbill,
  offisy,
} satisfies Record<string, Competitor>;

export type CompetitorId = keyof typeof COMPETITORS;
