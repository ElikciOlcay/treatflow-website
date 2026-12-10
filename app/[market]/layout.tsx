import type { Metadata } from "next";
import {
  htmlLangTags,
  isPrefixedMarket,
  prefixedMarkets,
  type PrefixedMarket,
} from "@/app/i18n/config";
import { marketLayoutMetadata } from "@/app/i18n/market-metadata";
import Navigation from "@/app/components/Navigation";
import Footer from "@/app/components/Footer";
import RootDocument from "@/app/components/RootDocument";
import { rootMetadata, rootViewport } from "@/app/root-metadata";

export const viewport = rootViewport;

export function generateStaticParams() {
  return prefixedMarkets.map((market) => ({ market }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ market: string }>;
}): Promise<Metadata> {
  const { market: raw } = await params;
  if (!isPrefixedMarket(raw)) return rootMetadata;
  return marketLayoutMetadata(raw);
}

export default async function MarketLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ market: string }>;
}) {
  const { market: raw } = await params;
  // Unbekannte einteilige Adresse (z. B. /gibt-es-nicht): nur das Gerüst rendern, die Seite
  // darunter ruft notFound() auf → app/[market]/not-found.tsx zeigt die eigene 404 (Status 404).
  // notFound() direkt im Root-Layout würde Nexts schwarze Standardseite zeigen.
  if (!isPrefixedMarket(raw)) {
    return <RootDocument lang="de">{children}</RootDocument>;
  }
  const market = raw as PrefixedMarket;

  return (
    <RootDocument lang={htmlLangTags[market]}>
      <div className="min-h-screen bg-white">
        {/* Organization + WebSite (JSON-LD) kommen aus dem Footer (SiteSchema). */}
        <Navigation market={market} />
        {children}
        <Footer market={market} />
      </div>
    </RootDocument>
  );
}
