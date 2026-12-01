# Blog-Redaktionsplan (international)

Jede Woche erscheint **ein Thema in allen 8 Sprachen** (de, en, tr, nl, it, pl, es, fr).
Die wöchentliche Cloud-Aufgabe nimmt die **erste Zeile mit Status `offen`**, schreibt
die Artikel, setzt den Status auf `live (JJJJ-MM-TT)` und merged.

- **DE vorhanden** = es gibt schon einen deutschen Artikel unter `app/(de)/blog/<deSlug>/`.
  Dann nur `deSlug` im Thema setzen und die 7 anderen Sprachen schreiben.
- **DE neu** = auch die deutsche Fassung in `lib/blog-intl/posts/de.ts` schreiben.
- Bilder: nur vorhandene Dateien aus `public/images/blog/`, `public/images/lifestyle/`
  oder `public/images/branchen/` verwenden.
- Neue Themen dürfen unten angehängt werden. Keine DACH-only-Themen
  (Kasse/POS, Treatflow Pay, TSE, RKSV, NiSV, WhatsApp-Versand, Gutscheine, Buchhaltung) – die bleiben im deutschen Blog.
- Länderspezifische Artikel (nur eine Sprache) stehen in `BLOG_MARKTPLAN.md`.

| # | Status | Themen-ID | DE | Arbeitstitel | Fokus (EN) | pageKeys | Bild |
|---|--------|-----------|----|--------------|------------|----------|------|
| 1 | live (2026-11-01) | choose-salon-software | `beste-kosmetikstudio-software-2026` | Salonsoftware auswählen | salon software | beauty-salon-software, features, pricing, software-comparison | /images/blog/beste-kosmetikstudio-software-2026.jpg |
| 2 | live (2026-11-01) | reduce-no-shows | `no-shows-reduzieren-kosmetikstudio` | No-Shows reduzieren | reduce no-shows salon | messaging, online-booking, appointment-calendar | /images/blog/no-shows-reduzieren.jpg |
| 3 | live (2026-11-01) | online-booking-salon | `online-buchungssystem-vorteile` | Online-Buchung | online booking salon | online-booking, appointment-calendar, studio-website | /images/blog/online-buchung-vorteile.jpg |
| 4 | live (2026-11-01) | digital-consultation-forms | `anamnesebogen-kosmetikstudio` | Digitale Anamnese | consultation form beauty salon | forms, treatment-documentation, client-records | /images/blog/anamnesebogen-kosmetikstudio.jpg |
| 5 | live (2026-11-01) | client-retention | `kundenbindung-kosmetikstudio-5-strategien` | Kundenbindung | client retention salon | messaging, client-records, vouchers | /images/blog/kundenbindung-strategien.jpg |
| 6 | live (2026-11-01) | gdpr-beauty-salon | `dsgvo-datenschutz-kosmetikstudio` | Datenschutz im Studio | GDPR beauty salon | client-records, forms, treatment-documentation | /images/blog/dsgvo-kosmetikstudio.jpg |
| 7 | live (2026-11-03) | pricing-beauty-treatments | `preisgestaltung-kosmetikbehandlungen` | Preise für Behandlungen kalkulieren | how to price beauty treatments | pricing, client-records, features | /images/blog/preisgestaltung-guide.jpg |
| 8 | live (2026-11-10) | cancellation-policy-salon | `stornogebuehren-kosmetikstudio` | Stornoregeln und Ausfallgebühren | salon cancellation policy | online-booking, messaging, appointment-calendar | /images/blog/no-shows.png |
| 9 | live (2026-11-17) | google-reviews-salon | `google-bewertungen-kosmetikstudio` | Mehr Google-Bewertungen | get more google reviews salon | messaging, online-booking, studio-website | /images/blog/google-business-kosmetik.jpg |
| 10 | live (2026-11-24) | win-back-clients | `kunden-reaktivieren-kosmetikstudio` | Inaktive Kundinnen zurückholen | win back salon clients | messaging, client-records, vouchers | /images/blog/kunden-reaktivieren-kosmetikstudio.jpg |
| 11 | zurückgestellt (WhatsApp nur DACH) | whatsapp-for-salons | `whatsapp-kosmetikstudio` | WhatsApp im Studio | whatsapp for beauty salons | messaging, online-booking, client-records | /images/blog/whatsapp-kosmetikstudio.jpg |
| 12 | live (2026-11-24) | open-beauty-salon | `kosmetikstudio-eroeffnen-guide` | Studio eröffnen – Leitfaden | how to open a beauty salon | beauty-salon-software, pricing, features | /images/blog/kosmetikstudio-eroeffnen.jpg |
| 13 | live (2026-12-01) | treatment-documentation-guide | `behandlungsdokumentation-kosmetik` | Behandlungen dokumentieren | treatment records beauty | treatment-documentation, client-records, forms | /images/lifestyle/dokumentation-waehrend-behandlung.png |
| 14 | offen | raise-prices-salon | `preiserhoehung-kosmetikstudio` | Preiserhöhung kommunizieren | how to raise prices salon | pricing, messaging, client-records | /images/blog/preiserhoehung-kosmetikstudio.jpg |
| 15 | offen | first-clients-new-salon | `erste-kundinnen-gewinnen-kosmetikstudio` | Die ersten Kundinnen gewinnen | get first clients beauty salon | online-booking, studio-website, messaging | /images/blog/erste-kundinnen-gewinnen.jpg |
| 16 | offen | laser-clinic-workflow | DE neu | Laserstudio organisieren: Serien, Abstände, Doku | laser hair removal clinic management | laser-hair-removal-software, treatment-documentation, forms | /images/lifestyle/laser-studio-beratung.png |
| 17 | offen | social-media-salon | `social-media-marketing-kosmetikstudio` | Social Media fürs Studio | social media for beauty salons | online-booking, studio-website, messaging | /images/blog/social-media-marketing.jpg |
| 18 | offen | sell-retail-products | `zusatzumsatz-kosmetikstudio-produkte` | Zusatzumsatz mit Produkten | sell retail products salon | shop, client-records, messaging | /images/blog/produktverkauf-guide.jpg |
| 19 | offen | before-after-photos | DE neu | Vorher-Nachher-Fotos richtig machen (Einwilligung, Licht, Ablage) | before and after photos aesthetics consent | treatment-documentation, forms, client-records | /images/lifestyle/dokumentation-vorher-nachher.png |
| 20 | offen | hiring-salon-staff | `mitarbeiterfuehrung-beauty-business` | Team führen im Beauty-Business | manage salon staff | appointment-calendar, client-records, features | /images/blog/mitarbeiterfuehrung.jpg |
| 21 | offen | hygiene-salon | `hygiene-sicherheit-kosmetikstudio` | Hygiene im Studio | beauty salon hygiene checklist | forms, treatment-documentation, client-records | /images/blog/hygiene-sicherheit.jpg |
| 22 | offen | lash-studio-retention | `lash-wimpern-kundenbindung` | Lash-Kundinnen halten (Refill-Rhythmus) | lash extension client retention | lash-studio-software, messaging, online-booking | /images/blog/lash-kundenbindung.jpg |
| 23 | offen | aesthetic-clinic-consultation | DE neu | Beratungsgespräch in der Ästhetik strukturieren | aesthetic consultation process | aesthetic-clinic-software, forms, treatment-documentation | /images/lifestyle/aesthetik-medizin-beratung.png |
| 24 | offen | seasonal-marketing-salon | `saisonales-marketing-beauty-studios` | Saisonales Marketing | seasonal marketing ideas salon | messaging, vouchers, online-booking | /images/blog/saisonales-marketing.jpg |
| 25 | offen | email-marketing-salon | `email-marketing-kosmetikstudios` | E-Mail-Marketing | email marketing for salons | messaging, client-records, vouchers | /images/blog/email-marketing-kosmetikstudios.jpg |
| 26 | offen | salon-schedule-planning | `wochenplanung-termine-kosmetikstudio` | Wochenplanung und Auslastung | salon schedule planning utilisation | appointment-calendar, online-booking, messaging | /images/blog/wochenplanung-termine.jpg |
| 27 | offen | pmu-studio-workflow | DE neu | PMU-Studio: Beratung, Einwilligung, Nachbehandlung | permanent makeup consent and aftercare | permanent-makeup-software, forms, messaging | /images/branchen/hero-pmu.jpg |
| 28 | zurückgestellt (Gutscheine nur DACH) | gift-vouchers-salon | `gutscheine-kosmetikstudio-verkaufen` | Gutscheine verkaufen | sell gift vouchers salon | vouchers, messaging, studio-website | /images/blog/produktverkauf-guide.jpg |
| 29 | offen | holiday-cover-salon | `urlaub-vertretung-kosmetikstudio` | Urlaub und Vertretung planen | salon holiday closure planning | appointment-calendar, messaging, online-booking | /images/blog/urlaub-vertretung-studio.jpg |
| 30 | offen | salon-website-guide | DE neu | Website fürs Studio: Was wirklich Buchungen bringt | beauty salon website that converts | studio-website, online-booking, pricing | /images/lifestyle/online-buchung-smartphone.png |
| 31 | offen | nail-salon-organisation | DE neu | Nagelstudio organisieren: Auffüllen, Pausen, Zeiten | nail salon booking and scheduling | nail-salon-software, appointment-calendar, online-booking | /images/branchen/hero-nagelstudio.jpg |
| 32 | offen | treatment-room-setup | `behandlungsraum-einrichten-kosmetikstudio` | Behandlungsraum einrichten | set up treatment room | beauty-salon-software, features, appointment-calendar | /images/blog/behandlungsraum-einrichten.jpg |
