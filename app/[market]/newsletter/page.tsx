import { notFound } from "next/navigation";
import { buildPageMetadata } from "@/app/i18n/seo";
import { isPrefixedMarket, type PrefixedMarket } from "@/app/i18n/config";
import NewsletterPage from "@/app/site/pages/NewsletterPage";
import { getNewsletterContent } from "@/app/site/content/newsletter";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ market: string }>;
}) {
  const { market: raw } = await params;
  if (!isPrefixedMarket(raw)) return {};
  const market = raw as PrefixedMarket;
  const { meta } = getNewsletterContent(market);
  return buildPageMetadata({
    pageKey: "newsletter",
    locale: market,
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
  });
}

/**
 * Gleiche Seite wie DE (/newsletter), Inhalte aus app/site/content/newsletter/<lang>.ts.
 */
export default async function Page({
  params,
}: {
  params: Promise<{ market: string }>;
}) {
  const { market: raw } = await params;
  if (!isPrefixedMarket(raw)) notFound();
  const market = raw as PrefixedMarket;
  return <NewsletterPage market={market} />;
}
