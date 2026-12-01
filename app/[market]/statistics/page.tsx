import { notFound } from "next/navigation";
import { buildPageMetadata } from "@/app/i18n/seo";
import { isPrefixedMarket, type PrefixedMarket } from "@/app/i18n/config";
import StatisticsPage from "@/app/site/pages/StatisticsPage";
import { getStatisticsContent } from "@/app/site/content/statistics";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ market: string }>;
}) {
  const { market: raw } = await params;
  if (!isPrefixedMarket(raw)) return {};
  const market = raw as PrefixedMarket;
  const { meta } = getStatisticsContent(market);
  return buildPageMetadata({
    pageKey: "statistics",
    locale: market,
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
  });
}

/**
 * Gleiche Seite wie DE (/statistiken), Inhalte aus app/site/content/statistics/<lang>.ts.
 */
export default async function Page({
  params,
}: {
  params: Promise<{ market: string }>;
}) {
  const { market: raw } = await params;
  if (!isPrefixedMarket(raw)) notFound();
  const market = raw as PrefixedMarket;
  return <StatisticsPage market={market} />;
}
