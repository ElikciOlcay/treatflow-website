"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, CalendarX2, Sparkles } from "lucide-react";
import { isPrefixedMarket } from "@/app/i18n/config";
import type { SiteMarket } from "@/app/site/content/shared";
import { sitePagePath } from "@/app/i18n/site-pages";

/**
 * 404-Seite im Stil der Startseite. Die globale Not-Found-Seite kennt keine Route-Parameter,
 * daher wird die Sprache aus dem ersten Pfadsegment gelesen (/en/…, /tr/… usw., sonst Deutsch).
 */

type Copy = {
  eyebrow: string;
  title: string;
  text: string;
  home: string;
  features: string;
  cardTitle: string;
  cardSub: string;
  slot: string;
  toastTitle: string;
  toastText: string;
  popular: string;
  pricing: string;
  booking: string;
  blog: string;
};

const copy: Record<SiteMarket, Copy> = {
  de: {
    eyebrow: "Fehler 404",
    title: "Hier ist leider kein Termin frei.",
    text: "Die Seite, die du suchst, gibt es nicht (mehr). Vielleicht wurde sie verschoben oder der Link hat einen Tippfehler.",
    home: "Zur Startseite",
    features: "Funktionen ansehen",
    cardTitle: "Seite nicht gefunden",
    cardSub: "Heute nicht buchbar",
    slot: "404 · ausgebucht",
    toastTitle: "Alternativer Termin gefunden",
    toastText: "Startseite · jederzeit verfügbar",
    popular: "Beliebte Seiten",
    pricing: "Preise",
    booking: "Online-Buchung",
    blog: "Blog",
  },
  en: {
    eyebrow: "Error 404",
    title: "Sorry, no free slot here.",
    text: "The page you're looking for doesn't exist (anymore). It may have moved, or the link has a typo.",
    home: "Back to homepage",
    features: "See features",
    cardTitle: "Page not found",
    cardSub: "Not bookable today",
    slot: "404 · fully booked",
    toastTitle: "Alternative slot found",
    toastText: "Homepage · always available",
    popular: "Popular pages",
    pricing: "Pricing",
    booking: "Online booking",
    blog: "Blog",
  },
  nl: {
    eyebrow: "Fout 404",
    title: "Hier is helaas geen afspraak vrij.",
    text: "De pagina die je zoekt bestaat niet (meer). Misschien is ze verplaatst of zit er een typfout in de link.",
    home: "Naar de homepage",
    features: "Functies bekijken",
    cardTitle: "Pagina niet gevonden",
    cardSub: "Vandaag niet boekbaar",
    slot: "404 · volgeboekt",
    toastTitle: "Alternatieve afspraak gevonden",
    toastText: "Homepage · altijd beschikbaar",
    popular: "Populaire pagina's",
    pricing: "Prijzen",
    booking: "Online boeken",
    blog: "Blog",
  },
  it: {
    eyebrow: "Errore 404",
    title: "Qui purtroppo non c'è nessun appuntamento libero.",
    text: "La pagina che cerchi non esiste (più). Forse è stata spostata o il link contiene un errore di battitura.",
    home: "Torna alla home",
    features: "Scopri le funzioni",
    cardTitle: "Pagina non trovata",
    cardSub: "Oggi non prenotabile",
    slot: "404 · tutto esaurito",
    toastTitle: "Appuntamento alternativo trovato",
    toastText: "Home · sempre disponibile",
    popular: "Pagine più visitate",
    pricing: "Prezzi",
    booking: "Prenotazione online",
    blog: "Blog",
  },
  pl: {
    eyebrow: "Błąd 404",
    title: "Niestety, tu nie ma wolnego terminu.",
    text: "Strona, której szukasz, nie istnieje (już). Mogła zostać przeniesiona albo link zawiera literówkę.",
    home: "Na stronę główną",
    features: "Zobacz funkcje",
    cardTitle: "Nie znaleziono strony",
    cardSub: "Dziś niedostępna",
    slot: "404 · brak miejsc",
    toastTitle: "Znaleziono inny termin",
    toastText: "Strona główna · zawsze dostępna",
    popular: "Popularne strony",
    pricing: "Cennik",
    booking: "Rezerwacje online",
    blog: "Blog",
  },
  es: {
    eyebrow: "Error 404",
    title: "Lo sentimos, aquí no hay cita libre.",
    text: "La página que buscas no existe (ya). Puede que se haya movido o que el enlace tenga un error.",
    home: "Ir a la página de inicio",
    features: "Ver funciones",
    cardTitle: "Página no encontrada",
    cardSub: "Hoy no disponible",
    slot: "404 · completo",
    toastTitle: "Cita alternativa encontrada",
    toastText: "Inicio · siempre disponible",
    popular: "Páginas populares",
    pricing: "Precios",
    booking: "Reservas online",
    blog: "Blog",
  },
  fr: {
    eyebrow: "Erreur 404",
    title: "Désolé, aucun créneau libre ici.",
    text: "La page que vous cherchez n'existe pas (ou plus). Elle a peut-être été déplacée, ou le lien contient une faute de frappe.",
    home: "Retour à l'accueil",
    features: "Voir les fonctionnalités",
    cardTitle: "Page introuvable",
    cardSub: "Pas réservable aujourd'hui",
    slot: "404 · complet",
    toastTitle: "Créneau alternatif trouvé",
    toastText: "Accueil · toujours disponible",
    popular: "Pages populaires",
    pricing: "Tarifs",
    booking: "Réservation en ligne",
    blog: "Blog",
  },
  tr: {
    eyebrow: "Hata 404",
    title: "Maalesef burada boş randevu yok.",
    text: "Aradığınız sayfa mevcut değil (artık). Taşınmış olabilir ya da bağlantıda bir yazım hatası var.",
    home: "Ana sayfaya dön",
    features: "Özellikleri görün",
    cardTitle: "Sayfa bulunamadı",
    cardSub: "Bugün rezerve edilemez",
    slot: "404 · dolu",
    toastTitle: "Alternatif randevu bulundu",
    toastText: "Ana sayfa · her zaman müsait",
    popular: "Popüler sayfalar",
    pricing: "Fiyatlar",
    booking: "Online randevu",
    blog: "Blog",
  },
};

export default function NotFoundView({ mode = "global" }: { mode?: "global" | "segment" }) {
  const pathname = usePathname();
  const first = pathname?.split("/").filter(Boolean)[0];
  const market: SiteMarket = isPrefixedMarket(first) ? first : "de";
  const t = copy[market];
  // In einer Sprach-Route (/en/…) stehen Navigation und Footer schon drumherum
  const ownHeader = mode === "global" || !isPrefixedMarket(first);
  const home = sitePagePath(market, "home") ?? "/";
  const features = sitePagePath(market, "features");
  const quick = [
    { label: t.pricing, href: sitePagePath(market, "pricing") },
    { label: t.booking, href: sitePagePath(market, "online-booking") },
    { label: t.blog, href: sitePagePath(market, "blog") },
  ].filter((l): l is { label: string; href: string } => !!l.href);

  return (
    <main lang={market} className="relative flex min-h-screen flex-col overflow-hidden bg-white">
      {/* Farbverlauf wie im Hero der Startseite */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -bottom-40 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 opacity-25 blur-[120px]" />
        <div className="absolute -top-32 right-0 h-80 w-80 rounded-full bg-sky-300 opacity-20 blur-[100px]" />
      </div>

      {ownHeader ? (
        <header className="relative mx-auto flex w-full max-w-7xl items-center px-4 py-5 sm:px-6 lg:px-8">
          <Link href={home} aria-label="Treatflow">
            <img src="/images/logos/treatflow-logo.svg" alt="Treatflow Logo" className="h-8 w-auto" />
          </Link>
        </header>
      ) : (
        <div className="h-20 lg:h-24" />
      )}

      <div className="relative mx-auto grid w-full max-w-6xl flex-1 items-center gap-14 px-4 pb-20 pt-6 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:px-8">
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-medium text-gray-700 ring-1 ring-gray-200">
            <CalendarX2 className="h-4 w-4 text-fuchsia-500" />
            {t.eyebrow}
          </p>
          <div
            className="mt-6 bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 bg-clip-text text-[7rem] font-bold leading-none tracking-[-0.06em] text-transparent sm:text-[10rem]"
            aria-hidden="true"
          >
            404
          </div>
          <h1 className="mt-4 text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-gray-950 sm:text-5xl">{t.title}</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-gray-600 lg:mx-0">{t.text}</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <Link
              href={home}
              className="group inline-flex items-center gap-2 rounded-full bg-gray-950 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-gray-800"
            >
              {t.home}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            {features && (
              <Link
                href={features}
                className="inline-flex items-center rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-gray-950 ring-1 ring-gray-300 transition-colors hover:ring-gray-950"
              >
                {t.features}
              </Link>
            )}
          </div>
          {quick.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm lg:justify-start">
              <span className="text-gray-500">{t.popular}:</span>
              {quick.map((l) => (
                <Link key={l.href} href={l.href} className="font-medium text-gray-950 underline-offset-4 hover:underline">
                  {l.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Kleine Kalender-Karte: der gesuchte „Termin“ ist ausgebucht */}
        <div className="relative mx-auto w-full max-w-sm animate-toast-in motion-reduce:animate-none" aria-hidden="true">
          <div className="rounded-3xl bg-white p-5 shadow-[0_40px_90px_-40px_rgba(30,27,75,0.45)] ring-1 ring-gray-900/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-950">{t.cardTitle}</p>
                <p className="text-xs text-gray-500">{t.cardSub}</p>
              </div>
              <span className="flex gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </span>
            </div>
            <div className="mt-5 space-y-2.5">
              {["09:00", "10:30", "12:00", "14:00", "15:30"].map((time, i) => (
                <div key={time} className="flex items-center gap-3">
                  <span className="w-11 text-xs tabular-nums text-gray-400">{time}</span>
                  {i === 2 ? (
                    <div className="flex h-11 flex-1 items-center justify-center rounded-xl border-2 border-dashed border-fuchsia-300 bg-fuchsia-50 text-sm font-semibold text-fuchsia-600">
                      {t.slot}
                    </div>
                  ) : (
                    <div className={`h-11 flex-1 rounded-xl ${["bg-indigo-100", "bg-emerald-100", "", "bg-sky-100", "bg-violet-100"][i]}`} />
                  )}
                </div>
              ))}
            </div>
          </div>
          <div
            style={{ animationDelay: "900ms" }}
            className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl bg-white py-3 pl-3 pr-5 shadow-[0_20px_50px_-20px_rgba(30,27,75,0.45)] ring-1 ring-gray-900/5 animate-toast-in motion-reduce:animate-none sm:-left-10"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Sparkles className="h-4 w-4" />
            </span>
            <span>
              <span className="block text-[13px] font-semibold text-gray-950">{t.toastTitle}</span>
              <span className="block text-xs text-gray-500">{t.toastText}</span>
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
