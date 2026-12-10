import Link from 'next/link';
import MobileMenu from "./MobileMenu";
import ChristmasHat from "./ChristmasHat";
import { NavMainMenus, NavMoreMenu } from "./NavMenus";
import { APP_LOGIN_BY_MARKET, APP_REGISTER_BY_MARKET } from "../i18n/market-access";
import { marketHomePath } from "../i18n/config";
import { getUiChrome } from "../i18n/markets/ui-chrome";
import type { SiteMarket } from "../site/content/shared";
import { getNavigationContent, type NavigationContent } from "../site/content/navigation";
import { resolveNavigation } from "../site/content/navigation/resolve";

/**
 * Hauptnavigation aller Sprachen (Aufbau wie Fresha): Logo, Branchen/Funktionen/Preise links,
 * rechts Login, „Kostenlos testen“ und die „Menü“-Pille mit Nebenpunkten und Sprachwahl.
 * Inhalte: app/site/content/navigation/<lang>.ts
 */
export default function Navigation({
    market = "de",
    content,
}: {
    market?: SiteMarket;
    content?: NavigationContent;
} = {}) {
    const nav = resolveNavigation(content ?? getNavigationContent(market), market);
    const loginUrl = APP_LOGIN_BY_MARKET[market];
    const registerUrl = APP_REGISTER_BY_MARKET[market];
    const menuLabel = market === "de" ? "Menü" : nav.menuAria ?? getUiChrome(market).menuAria;

    return (
        <nav className="fixed top-0 z-50 w-full border-b border-gray-100 bg-white/90 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:h-[72px] lg:px-8">
                <div className="flex items-center gap-10">
                    <Link href={marketHomePath(market)} className="flex flex-shrink-0 items-center">
                        <span className="relative inline-block">
                            <img src="/images/logos/treatflow-logo.svg" alt="Treatflow Logo" className="block h-8 w-auto" />
                            <ChristmasHat />
                        </span>
                    </Link>
                    <NavMainMenus nav={nav} />
                </div>

                <div className="hidden items-center gap-2.5 lg:flex">
                    <a
                        href={loginUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full px-4 py-2 text-sm font-semibold text-gray-950 ring-1 ring-gray-300 transition-colors hover:ring-gray-950"
                    >
                        {nav.login}
                    </a>
                    <a
                        href={registerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-gray-950 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-gray-800"
                    >
                        {nav.cta}
                    </a>
                    <NavMoreMenu nav={nav} market={market} label={menuLabel} />
                </div>

                <MobileMenu market={market} nav={nav} loginUrl={loginUrl} registerUrl={registerUrl} menuLabel={menuLabel} />
            </div>
        </nav>
    );
}
