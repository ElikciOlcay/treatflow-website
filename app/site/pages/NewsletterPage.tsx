import FeaturePage from "./FeaturePage";
import { getNewsletterContent } from "@/app/site/content/newsletter";
import type { SiteMarket } from "@/app/site/content/shared";

/** Seite „newsletter“ für alle Sprachen (DE: /newsletter, sonst app/[market]/newsletter, NL: /nl/nieuwsbrief). */
export default function NewsletterPage({ market }: { market: SiteMarket }) {
  return <FeaturePage content={getNewsletterContent(market)} market={market} pageKey="newsletter" theme="purple" />;
}
