import type { Metadata } from "next";
import { BASE_URL, marketPathPrefix, ogLocaleTags, type PrefixedMarket } from "./config";
import { twitterCard } from "./seo";
import { rootMetadata } from "@/app/root-metadata";
import { getHomeContent } from "@/app/site/content/home";

const languageNames: Record<PrefixedMarket, string> = {
  en: "English",
  tr: "Turkish",
  nl: "Dutch",
  it: "Italian",
  pl: "Polish",
  es: "Spanish",
  fr: "French",
};

/**
 * Standard-Metadaten aller Seiten einer Sprache (Layouts unter app/[market] und app/<lang>).
 * Titel, Beschreibung, og- und Twitter-Angaben kommen aus der Startseite der Sprache, damit
 * eine Seite ohne eigene Angaben nie die deutschen Standardwerte erbt.
 */
export function marketLayoutMetadata(market: PrefixedMarket): Metadata {
  const url = `${BASE_URL}${marketPathPrefix[market]}`;
  const homeMeta = getHomeContent(market).meta;
  const title =
    homeMeta?.title ??
    "Treatflow: All-in-One Software for Beauty Salons & Aesthetic Clinics";
  const description =
    homeMeta?.description ??
    "Treatflow is software for beauty salons and aesthetic clinics: online booking, client records, digital forms, treatment documentation and automated follow-ups. Hosted in the EU. 14-day free trial.";
  const image = `${BASE_URL}/images/og-image.png`;

  return {
    ...rootMetadata,
    metadataBase: new URL(BASE_URL),
    title: {
      default: title,
      template: "%s | Treatflow",
    },
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: ogLocaleTags[market],
      url,
      siteName: "Treatflow",
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: "Treatflow" }],
    },
    twitter: twitterCard(title, description, image),
    other: {
      language: languageNames[market],
    },
  };
}
