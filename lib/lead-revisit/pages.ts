import { isPrefixedMarket } from "@/app/i18n/config";
import { EN_SLUGS, marketSlug } from "@/app/i18n/market-routes";

/**
 * Seiten, deren Aufruf für wiedererkannte Studios gespeichert wird
 * (Lead-Revisit-Tracking). Die Zuordnung läuft über den Pfad, damit alle
 * Sprachversionen ohne Eingriff in die einzelnen Seiten erfasst werden.
 */
export type VisitPageKey = "pricing" | "kasse" | "features";

export type VisitPage = { pageKey: VisitPageKey; path: string; locale: string };

const DE_PAGES: Record<string, VisitPageKey> = {
  "/preise": "pricing",
  "/funktionen": "features",
  // Kasse gibt es nur auf der deutschen Website (DE/AT).
  "/kassensystem-kosmetikstudio": "kasse",
  "/kassensystem-kosmetikstudio-deutschland": "kasse",
  "/kosmetikstudio-kasse": "kasse",
  "/kasse-mit-kundenkartei-kosmetikstudio": "kasse",
  "/registrierkasse-kosmetikstudio-oesterreich": "kasse",
  "/registrierkasse-nagelstudio": "kasse",
  "/registrierkasse-massage": "kasse",
  "/kassensystem-fusspflege": "kasse",
};

const MARKET_PAGES = ["pricing", "features"] as const;

export function resolveVisitPage(pathname: string | null | undefined): VisitPage | null {
  if (!pathname || !pathname.startsWith("/") || pathname.startsWith("//")) return null;
  const path = pathname.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  if (path.length > 200) return null;

  const dePage = DE_PAGES[path];
  if (dePage) return { pageKey: dePage, path, locale: "de" };

  const segments = path.split("/").filter(Boolean);
  if (segments.length !== 2 || !isPrefixedMarket(segments[0])) return null;
  const [market, slug] = segments;
  for (const pageKey of MARKET_PAGES) {
    if (slug === marketSlug(market, pageKey) || slug === EN_SLUGS[pageKey]) {
      return { pageKey, path, locale: market };
    }
  }
  return null;
}
