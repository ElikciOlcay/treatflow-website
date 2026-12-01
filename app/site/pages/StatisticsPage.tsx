import FeaturePage from "./FeaturePage";
import { getStatisticsContent } from "@/app/site/content/statistics";
import type { SiteMarket } from "@/app/site/content/shared";

/** Seite „statistics“ für alle Sprachen (DE: /statistiken, sonst app/[market]/statistics mit lokalen Slugs). */
export default function StatisticsPage({ market }: { market: SiteMarket }) {
  return <FeaturePage content={getStatisticsContent(market)} market={market} pageKey="statistics" theme="blue" />;
}
