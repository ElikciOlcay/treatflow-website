"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import {
  MARKET_COOKIE,
  isPrefixedMarket,
  hreflangTags,
  marketHomePath,
  marketLabels,
  marketPathPrefix,
  resolveSiteMarket,
  switchableMarkets,
  type Market,
} from "../i18n/config";
import { delocalizeSlug } from "../i18n/market-routes";
import { getPagePath, seoPageSlugs, type SeoPageKey } from "../i18n/seo";
import { getUiChrome } from "../i18n/markets/ui-chrome";

const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/** Ermittelt die entsprechende Seite in der Zielsprache (Fallback: Startseite). */
function equivalentPath(pathname: string | null, target: Market): string {
  const home = marketHomePath(target);
  if (!pathname) return home;

  const segments = pathname.split("/").filter(Boolean);
  let from: Market = "de";
  if (segments[0] && isPrefixedMarket(segments[0])) {
    from = segments[0];
    segments.shift();
  }
  const rest = segments.join("/");
  if (!rest) return home;

  // Blogartikel sind nicht 1:1 uebersetzt → Blog-Index der Zielsprache
  if (segments[0] === "blog") {
    return target === "de" ? "/blog" : `${marketPathPrefix[target]}/blog`;
  }

  const candidates = new Set<string>([rest]);
  if (from !== "de") {
    const en = delocalizeSlug(from, rest);
    if (en) candidates.add(en);
  }

  const keys = Object.keys(seoPageSlugs) as SeoPageKey[];
  const key = keys.find((k) => {
    const slug = seoPageSlugs[k][from];
    return slug !== undefined && slug !== "" && candidates.has(slug);
  });
  if (!key || seoPageSlugs[key][target] === undefined) return home;
  return getPagePath(target, key);
}

/**
 * Sprachumschalter: kleine Linkzeile im Footer. Jeder Eintrag ist ein echter Link auf die
 * entsprechende Seite der Zielsprache (Fallback: deren Startseite) und damit crawlbar.
 */
export default function CountrySwitcher({ current, tone = "dark" }: { current: Market; tone?: "dark" | "light" }) {
  const pathname = usePathname();
  const active = resolveSiteMarket(current);
  const ariaLabel = active === "de" ? "Sprache" : getUiChrome(active).languageAria;

  function rememberLanguage(market: Market) {
    document.cookie = `${MARKET_COOKIE}=${market}; path=/; max-age=${COOKIE_MAX_AGE}; samesite=lax`;
  }

  return (
    <nav aria-label={ariaLabel} className={tone === "light" ? "flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-gray-500" : "flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-gray-500"}>
      <Globe className="h-3.5 w-3.5" aria-hidden />
      {switchableMarkets.map((market) => (
        <Link
          key={market}
          href={equivalentPath(pathname, market)}
          hrefLang={hreflangTags[market]}
          lang={hreflangTags[market]}
          aria-current={market === active ? "true" : undefined}
          onClick={() => rememberLanguage(market)}
          className={tone === "light" ? (market === active ? "font-semibold text-gray-950" : "transition-colors hover:text-gray-950") : market === active ? "text-gray-300" : "hover:text-white transition-colors"}
        >
          {marketLabels[market]}
        </Link>
      ))}
    </nav>
  );
}
