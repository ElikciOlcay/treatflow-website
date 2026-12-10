'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ChevronDown, Menu as MenuIcon } from 'lucide-react';
import CountrySwitcher from './CountrySwitcher';
import type { SiteMarket } from '../site/content/shared';
import type { ResolvedNavigation } from '../site/content/navigation/resolve';

type MenuKey = 'industries' | 'features' | 'more' | null;

/** Schließt das offene Menü bei Klick daneben, Escape und Seitenwechsel. */
function useMenuState() {
    const [open, setOpen] = useState<MenuKey>(null);
    const ref = useRef<HTMLDivElement>(null);
    const pathname = usePathname();

    useEffect(() => setOpen(null), [pathname]);
    useEffect(() => {
        if (!open) return;
        const onClick = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null);
        };
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
        document.addEventListener('mousedown', onClick);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('mousedown', onClick);
            document.removeEventListener('keydown', onKey);
        };
    }, [open]);

    return { open, setOpen, ref };
}

function Panel({ children, align = 'left', className = '' }: { children: ReactNode; align?: 'left' | 'right'; className?: string }) {
    return (
        <div
            className={`absolute top-full z-50 mt-3 rounded-2xl bg-white p-3 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.28)] ring-1 ring-gray-900/5 ${
                align === 'right' ? 'right-0' : '-left-3'
            } ${className}`}
        >
            {children}
        </div>
    );
}

function MenuLink({ href, children, sub }: { href: string; children: ReactNode; sub?: string }) {
    return (
        <Link href={href} className="block rounded-xl px-3 py-2 transition-colors hover:bg-gray-50">
            <span className="block text-[15px] font-medium text-gray-950">{children}</span>
            {sub && <span className="mt-0.5 block text-xs text-gray-500">{sub}</span>}
        </Link>
    );
}

/** Desktop: Branchen und Funktionen links neben dem Logo. */
export function NavMainMenus({ nav }: { nav: ResolvedNavigation }) {
    const { open, setOpen, ref } = useMenuState();
    const [pricing] = nav.links;
    const trigger = (key: Exclude<MenuKey, null>, label: string) => (
        <button
            type="button"
            onClick={() => setOpen(open === key ? null : key)}
            aria-expanded={open === key}
            className={`flex items-center gap-1 text-[15px] font-medium transition-colors ${open === key ? 'text-indigo-600' : 'text-gray-950 hover:text-indigo-600'}`}
        >
            {label}
            <ChevronDown className={`h-4 w-4 transition-transform ${open === key ? 'rotate-180' : ''}`} />
        </button>
    );

    return (
        <div ref={ref} className="hidden items-center gap-7 lg:flex">
            <div className="relative">
                {trigger('industries', nav.industriesLabel)}
                {open === 'industries' && (
                    <Panel className="w-64">
                        {nav.industries.map((item) => (
                            <MenuLink key={item.href} href={item.href}>
                                {item.label}
                            </MenuLink>
                        ))}
                    </Panel>
                )}
            </div>

            <div className="relative">
                {trigger('features', nav.featuresLabel)}
                {open === 'features' && (
                    <Panel className={nav.featureGroups.length > 0 ? 'w-[680px]' : 'w-72'}>
                        <div className={nav.featureGroups.length > 0 ? 'grid grid-cols-[1fr_1.4fr] gap-3' : ''}>
                            <div>
                                {nav.featured.map((item) => (
                                    <MenuLink key={item.href} href={item.href} sub={item.desc}>
                                        {item.label}
                                    </MenuLink>
                                ))}
                            </div>
                            {nav.featureGroups.length > 0 && (
                                <div className="grid grid-cols-2 gap-x-2 gap-y-3 rounded-xl bg-gray-50 p-3">
                                    {nav.featureGroups.map((group) => (
                                        <div key={group.title}>
                                            <p className="px-2 pb-1 text-xs font-medium text-gray-500">{group.title}</p>
                                            {group.items.map((item) => (
                                                <Link
                                                    key={item.href}
                                                    href={item.href}
                                                    className="block rounded-lg px-2 py-1.5 text-sm font-medium text-gray-950 transition-colors hover:bg-white"
                                                >
                                                    {item.label}
                                                </Link>
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                        {nav.allFeatures && (
                            <Link
                                href={nav.allFeatures.href}
                                className="mt-2 flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-950 transition-colors hover:bg-gray-50"
                            >
                                {nav.allFeatures.label}
                                <ArrowUpRight className="h-4 w-4" />
                            </Link>
                        )}
                    </Panel>
                )}
            </div>

            {pricing && (
                <Link href={pricing.href} className="text-[15px] font-medium text-gray-950 transition-colors hover:text-indigo-600">
                    {pricing.label}
                </Link>
            )}
        </div>
    );
}

/** Desktop: „Menü“-Pille rechts mit Nebenpunkten und Sprachwahl (wie Fresha). */
export function NavMoreMenu({ nav, market, label }: { nav: ResolvedNavigation; market: SiteMarket; label: string }) {
    const { open, setOpen, ref } = useMenuState();
    const links = [...nav.links.slice(1), ...nav.moreLinks];

    return (
        <div ref={ref} className="relative hidden lg:block">
            <button
                type="button"
                onClick={() => setOpen(open === 'more' ? null : 'more')}
                aria-expanded={open === 'more'}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-gray-950 ring-1 transition-colors ${
                    open === 'more' ? 'ring-gray-950' : 'ring-gray-300 hover:ring-gray-950'
                }`}
            >
                {label}
                <MenuIcon className="h-4 w-4" />
            </button>
            {open === 'more' && (
                <Panel align="right" className="w-64">
                    {links.map((link) => (
                        <MenuLink key={link.href} href={link.href}>
                            {link.label}
                        </MenuLink>
                    ))}
                    <div className="mx-3 my-2 border-t border-gray-100" />
                    <div className="px-3 py-2">
                        <CountrySwitcher current={market} tone="light" />
                    </div>
                </Panel>
            )}
        </div>
    );
}
