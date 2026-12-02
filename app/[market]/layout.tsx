import type { Metadata } from "next";
import { notFound } from "next/navigation";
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
  if (!isPrefixedMarket(raw)) notFound();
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
