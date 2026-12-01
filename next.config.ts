// next.config.js (TypeScript)

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // pdfkit lädt seine Schriftdaten zur Laufzeit von der Platte (Preisblatt des Preisrechners).
  serverExternalPackages: ['pdfkit'],
  compress: true,

  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
          // Mikrofon nur für die eigene Seite: KI-Diktat-Demo auf der Startseite
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(self), geolocation=()' },
        ],
      },
      {
        source: '/images/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      // Content-Language je Sprach-Prefix
      ...['en', 'tr', 'nl', 'it', 'pl', 'es', 'fr'].flatMap((lang) => [
        { source: `/${lang}`, headers: [{ key: 'Content-Language', value: lang }] },
        { source: `/${lang}/:path*`, headers: [{ key: 'Content-Language', value: lang }] },
      ]),
    ];
  },

  async rewrites() {
    return {
      // fallback rewrites greifen NUR, wenn weder eine Page-Route noch eine
      // statische Datei in /public unter dieser URL existiert. Damit liefert
      // /images/og-*.jpg fuer alle fehlenden OG-Bilder dynamisch ein Bild
      // aus /og?slug=...; bestehende statische OG-Bilder bleiben unberuehrt.
      fallback: [
        {
          source: '/images/og-:slug.png',
          destination: '/og?slug=:slug',
        },
        {
          source: '/images/og-:slug.jpg',
          destination: '/og?slug=:slug',
        },
      ],
    };
  },

  async redirects() {
    return [
      // Brand-Keywords: treatflow login
      { source: '/login', destination: 'https://app.treatflow.io/auth/login?lang=de', permanent: true },

      // vorhandene Redirects
      { source: '/home', destination: '/', permanent: true },
      { source: '/index', destination: '/', permanent: true },

      // Legacy English-NL / Laender-Maerkte → kanonisches Englisch (/en)
      { source: '/en-nl', destination: '/en', permanent: true },
      { source: '/en-nl/:path*', destination: '/en/:path*', permanent: true },
      { source: '/us', destination: '/en', permanent: true },
      { source: '/us/:path*', destination: '/en/:path*', permanent: true },
      { source: '/uk', destination: '/en', permanent: true },
      { source: '/uk/:path*', destination: '/en/:path*', permanent: true },
      { source: '/fi', destination: '/en', permanent: true },
      { source: '/fi/:path*', destination: '/en/:path*', permanent: true },
      { source: '/ie', destination: '/en', permanent: true },
      { source: '/ie/:path*', destination: '/en/:path*', permanent: true },
      { source: '/ca', destination: '/en', permanent: true },
      { source: '/ca/:path*', destination: '/en/:path*', permanent: true },
      { source: '/au', destination: '/en', permanent: true },
      { source: '/au/:path*', destination: '/en/:path*', permanent: true },
      { source: '/ae', destination: '/en', permanent: true },
      { source: '/ae/:path*', destination: '/en/:path*', permanent: true },

      // /es, /it, /fr, /nl sind wieder eigene Sprachen. Nur Early Access gibt es nicht mehr.
      { source: '/es/acceso-anticipado', destination: '/es', permanent: true },
      { source: '/it/accesso-anticipato', destination: '/it', permanent: true },
      { source: '/fr/acces-anticipe', destination: '/fr', permanent: true },
      { source: '/:lang(nl|it|pl|es|fr)/early-access', destination: '/:lang', permanent: true },

      // 404-Fixes: Alte URLs aus Search Console
      { source: '/cookie-richtlinie-eu', destination: '/datenschutz', permanent: true },
      { source: '/cookie-richtlinie-eu/', destination: '/datenschutz', permanent: true },
      { source: '/datenschutzerklaerung', destination: '/datenschutz', permanent: true },
      { source: '/datenschutzerklaerung/', destination: '/datenschutz', permanent: true },
      { source: '/category/behandlungsdokumentation', destination: '/behandlungsdokumentation', permanent: true },
      { source: '/category/behandlungsdokumentation/', destination: '/behandlungsdokumentation', permanent: true },
      { source: '/uber-treatflow', destination: '/ueber-uns', permanent: true },
      { source: '/uber-treatflow/', destination: '/ueber-uns', permanent: true },
      { source: '/category/digitale-kundenkartei', destination: '/kundenkartei-software', permanent: true },
      { source: '/category/digitale-kundenkartei/', destination: '/kundenkartei-software', permanent: true },
      { source: '/vom-papier-zum-pixel-warum-ihr-schoenheitssalon-treatflow-fuer-effektive-medizinische-anamnese-und-behandlungsdokumentation-benoetigt', destination: '/behandlungsdokumentation', permanent: true },
      { source: '/vom-papier-zum-pixel-warum-ihr-schoenheitssalon-treatflow-fuer-effektive-medizinische-anamnese-und-behandlungsdokumentation-benoetigt/', destination: '/behandlungsdokumentation', permanent: true },

      // Thematische Redirects alter Blogartikel auf passende Zielseiten
      {
        source: '/anamnese-im-kosmetikstudio-wie-sie-mit-der-richtigen-methode-erfolgreich-behandeln',
        destination: '/anamnesebogen-kosmetikstudio',
        permanent: true,
      },
      {
        source: '/warum-eine-digitale-kundenkartei-fuer-kosmetikstudios-unverzichtbar-ist',
        destination: '/kundenkartei-software',
        permanent: true,
      },
      {
        source: '/behandlungen-dokumentieren-wie-digitale-tools-den-prozess-optimieren',
        destination: '/behandlungsdokumentation',
        permanent: true,
      },
      {
        source: '/die-zukunft-der-kosmetikbranche-trends-und-technologien-die-kosmetikstudios-2024-kennen-sollten',
        destination: '/kosmetikstudio-software',
        permanent: true,
      },
      {
        source: '/die-zukunft-der-behandlungsdokumentation-in-kosmetikstudios',
        destination: '/behandlungsdokumentation-kosmetikstudio',
        permanent: true,
      },

      // mit trailing slash
      {
        source: '/anamnese-im-kosmetikstudio-wie-sie-mit-der-richtigen-methode-erfolgreich-behandeln/',
        destination: '/anamnesebogen-kosmetikstudio',
        permanent: true,
      },
      {
        source: '/warum-eine-digitale-kundenkartei-fuer-kosmetikstudios-unverzichtbar-ist/',
        destination: '/kundenkartei-software',
        permanent: true,
      },
      {
        source: '/behandlungen-dokumentieren-wie-digitale-tools-den-prozess-optimieren/',
        destination: '/behandlungsdokumentation',
        permanent: true,
      },
      {
        source: '/die-zukunft-der-kosmetikbranche-trends-und-technologien-die-kosmetikstudios-2024-kennen-sollten/',
        destination: '/kosmetikstudio-software',
        permanent: true,
      },
      {
        source: '/die-zukunft-der-behandlungsdokumentation-in-kosmetikstudios/',
        destination: '/behandlungsdokumentation-kosmetikstudio',
        permanent: true,
      },

      // Keyword-Kannibalisierung: Duplicate-Intent-Seiten konsolidieren
      { source: '/kundenkartei-kosmetikstudio', destination: '/kundenkartei-software', permanent: true },
      { source: '/kundenkartei-kosmetikstudio/', destination: '/kundenkartei-software', permanent: true },
      { source: '/terminsoftware-kosmetikstudio', destination: '/terminkalender', permanent: true },
      { source: '/terminsoftware-kosmetikstudio/', destination: '/terminkalender', permanent: true },
      { source: '/online-terminbuchung-kosmetikstudio', destination: '/online-buchungen', permanent: true },
      { source: '/online-terminbuchung-kosmetikstudio/', destination: '/online-buchungen', permanent: true },

      // Geo-Seiten auf Exact-Match-URLs umgezogen (kosmetikstudio-software-*)
      { source: '/studio-software-oesterreich', destination: '/kosmetikstudio-software-oesterreich', permanent: true },
      { source: '/studio-software-oesterreich/', destination: '/kosmetikstudio-software-oesterreich', permanent: true },
      { source: '/studio-software-deutschland', destination: '/kosmetikstudio-software-deutschland', permanent: true },
      { source: '/studio-software-deutschland/', destination: '/kosmetikstudio-software-deutschland', permanent: true },

      // Stub-/Legacy-Laenderpfade
      { source: '/at', destination: '/kosmetikstudio-software-oesterreich', permanent: true },
      { source: '/at/', destination: '/kosmetikstudio-software-oesterreich', permanent: true },

      // Exact-Match-Keywords auf bestehende Money-Pages
      { source: '/kosmetikstudio-terminplaner', destination: '/terminkalender', permanent: true },
      { source: '/kosmetikstudio-terminplaner/', destination: '/terminkalender', permanent: true },
      { source: '/online-buchung-kosmetikstudio', destination: '/online-buchungen', permanent: true },
      { source: '/online-buchung-kosmetikstudio/', destination: '/online-buchungen', permanent: true },

      // Alte SMS-Landing auf WhatsApp/Nachrichten
      { source: '/sms-erinnerungen-kosmetikstudio', destination: '/nachrichtenautomatisierung', permanent: true },
      { source: '/sms-erinnerungen-kosmetikstudio/', destination: '/nachrichtenautomatisierung', permanent: true },

      // EN keyword aliases → canonical /en pages (no duplicate 200s)
      { source: '/en/digital-consent-forms', destination: '/en/forms', permanent: true },
      { source: '/en/consultation-forms', destination: '/en/forms', permanent: true },
      { source: '/en/appointment-reminders', destination: '/en/messaging', permanent: true },
      { source: '/en/automated-messages', destination: '/en/messaging', permanent: true },
      { source: '/en/workflows', destination: '/en/client-workflows', permanent: true },
      { source: '/en/before-after-photos', destination: '/en/treatment-documentation', permanent: true },
      { source: '/en/ai-treatment-notes', destination: '/en/treatment-documentation', permanent: true },
      { source: '/en/ai-dictation', destination: '/en/treatment-documentation', permanent: true },
      { source: '/en/google-calendar-integration', destination: '/en/integrations', permanent: true },
      { source: '/en/zapier-integration', destination: '/en/integrations', permanent: true },
      { source: '/en/med-spa-software', destination: '/en/aesthetic-clinic-software', permanent: true },
      { source: '/en/skin-clinic-software', destination: '/en/aesthetic-clinic-software', permanent: true },
      { source: '/en/spa-software', destination: '/en/spa-wellness-software', permanent: true },
      { source: '/en/lash-salon-software', destination: '/en/lash-studio-software', permanent: true },
      { source: '/en/compare/fresha-alternative', destination: '/en/treatflow-vs-fresha', permanent: true },
      { source: '/en/compare/treatwell-alternative', destination: '/en/treatflow-vs-treatwell', permanent: true },
      // Further /en/compare/* aliases (Phorest, Vagaro, Booksy, Pabau) wait for verified comparison data.

      // TR Money Pages: alte EN-Slugs → lokalisierte Canonicals (keine Doppel-Indexierung)
      { source: '/tr/pricing', destination: '/tr/fiyatlar', statusCode: 301 },
      { source: '/tr/beauty-salon-software', destination: '/tr/guzellik-salonu-programi', statusCode: 301 },
      { source: '/tr/laser-hair-removal-software', destination: '/tr/lazer-epilasyon-programi', statusCode: 301 },
      { source: '/tr/client-records', destination: '/tr/musteri-takip-programi', statusCode: 301 },
      { source: '/tr/online-booking', destination: '/tr/online-randevu-sistemi', statusCode: 301 },
      { source: '/tr/client-workflows', destination: '/tr/musteri-otomasyonlari', statusCode: 301 },
      { source: '/tr/try-features', destination: '/tr/canli-demo', statusCode: 301 },
    ];
  },

  experimental: {
    optimizeCss: true,
    scrollRestoration: true,
    // Eigene 404-Seite, weil es mehrere Root-Layouts gibt
    globalNotFound: true,
  },

  ...(process.env.ANALYZE === 'true'
    ? {
      webpack: (config: any) => {
        config.plugins.push(
          new (require('@next/bundle-analyzer'))({
            enabled: true,
          })
        );
        return config;
      },
    }
    : {}),
};

export default nextConfig;
