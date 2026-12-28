'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import CountrySwitcher from './CountrySwitcher';
import type { SiteMarket } from '../site/content/shared';
import type { ResolvedNavigation } from '../site/content/navigation/resolve';

/**
 * Handy-Navigation wie Fresha: „Menü“-Pille, darunter ein ganzseitiges Blatt mit
 * großen Textzeilen (ohne Icons), Buttons und Sprachwahl unten.
 */
export default function MobileMenu({
    market,
    nav,
    loginUrl,
    registerUrl,
    menuLabel,
}: {
    market: SiteMarket;
    nav: ResolvedNavigation;
    loginUrl: string;
    registerUrl: string;
    menuLabel: string;
}) {
    const [isOpen, setIsOpen] = useState(false);
    const [section, setSection] = useState<'features' | 'industries' | null>(null);
    const pathname = usePathname();

    useEffect(() => setIsOpen(false), [pathname]);
    // Seite hinter dem offenen Menü nicht mitscrollen
    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    const close = () => setIsOpen(false);
    const toggle = (key: 'features' | 'industries') => setSection(section === key ? null : key);
    const features = [...nav.featured, ...nav.featureGroups.flatMap((g) => g.items)];

    const row = 'flex w-full items-center justify-between py-4 text-xl font-semibold tracking-[-0.01em] text-gray-950';
    const sub = 'block rounded-xl px-3 py-2.5 text-base text-gray-700 active:bg-gray-50';

    return (
        <div className="lg:hidden">
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-label={nav.menuAria ?? menuLabel}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-gray-950 ring-1 ring-gray-300"
            >
                {menuLabel}
                {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>

            {/* Portal: die Leiste hat backdrop-blur und wäre sonst Bezugsrahmen für position: fixed */}
            {isOpen && createPortal(
                <div className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-y-auto bg-white lg:hidden">
                    <div className="flex-1 divide-y divide-gray-100 px-5">
                        <div>
                            <button type="button" onClick={() => toggle('industries')} aria-expanded={section === 'industries'} className={row}>
                                {nav.industriesLabel}
                                <ChevronDown className={`h-5 w-5 text-gray-400 transition-transform ${section === 'industries' ? 'rotate-180' : ''}`} />
                            </button>
                            {section === 'industries' && (
                                <div className="pb-4">
                                    {nav.industries.map((item) => (
                                        <Link key={item.href} href={item.href} onClick={close} className={sub}>
                                            {item.label}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div>
                            <button type="button" onClick={() => toggle('features')} aria-expanded={section === 'features'} className={row}>
                                {nav.featuresLabel}
                                <ChevronDown className={`h-5 w-5 text-gray-400 transition-transform ${section === 'features' ? 'rotate-180' : ''}`} />
                            </button>
                            {section === 'features' && (
                                <div className="pb-4">
                                    {features.map((item) => (
                                        <Link key={item.href} href={item.href} onClick={close} className={sub}>
                                            {item.label}
                                        </Link>
                                    ))}
                                    {nav.allFeatures && (
                                        <Link href={nav.allFeatures.href} onClick={close} className={`${sub} flex items-center gap-1.5 font-medium text-gray-950`}>
                                            {nav.allFeatures.label}
                                            <ArrowUpRight className="h-4 w-4" />
                                        </Link>
                                    )}
                                </div>
                            )}
                        </div>

                        {[...nav.links, ...nav.moreLinks].map((link) => (
                            <Link key={link.href} href={link.href} onClick={close} className={row}>
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    <div className="space-y-3 border-t border-gray-100 px-5 pb-8 pt-5">
                        <a
                            href={registerUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block rounded-full bg-gray-950 py-3.5 text-center font-semibold text-white"
                        >
                            {nav.cta}
                        </a>
                        <a
                            href={loginUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block rounded-full py-3.5 text-center font-semibold text-gray-950 ring-1 ring-gray-300"
                        >
                            {nav.login}
                        </a>
                        <div className="pt-3">
                            <CountrySwitcher current={market} tone="light" />
                        </div>
                    </div>
                </div>,
                document.body,
            )}
        </div>
    );
}
