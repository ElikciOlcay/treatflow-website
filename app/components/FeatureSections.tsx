import { type LucideIcon, ArrowRight, Check } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { featureHeroThemes, type FeatureHeroThemeKey } from './FeatureHero';
import { APP_REGISTER_BY_MARKET } from '../i18n/market-access';
import { htmlLangTags } from '../i18n/config';
import { resolveHrefOrHome } from '../i18n/site-pages';
import { getFeatureCommon } from '../site/content/feature-common';
import type { SiteMarket } from '../site/content/shared';

type SectionHeaderProps = {
    eyebrow?: string;
    title: string;
    description?: string;
    align?: 'left' | 'center';
    /** Sprache (für lang/Silbentrennung); ohne Angabe Deutsch. */
    market?: SiteMarket;
};

/** Einheitlicher Abstand für alle Abschnitte der Funktions- und Branchenseiten */
const SECTION = 'py-20 sm:py-24 lg:py-28';

export function FeatureSectionHeader({
    eyebrow,
    title,
    description,
    align = 'center',
    market = 'de',
}: SectionHeaderProps) {
    return (
        <div className={`mb-12 lg:mb-16 ${align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}`}>
            {eyebrow && (
                <p className="text-sm font-semibold text-gray-500 mb-3">{eyebrow}</p>
            )}
            <h2 className="text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-gray-950 hyphens-none" lang={htmlLangTags[market]}>
                {title}
            </h2>
            {description && (
                <p className="mt-4 text-lg text-gray-600 leading-relaxed">{description}</p>
            )}
        </div>
    );
}

/** Drei Kernvorteile als ruhige Karten; sie blenden beim Scrollen ein und heben sich beim Überfahren leicht an. */
export function FeatureUnderstand({
    theme = 'indigo',
    title,
    description,
    items,
    market = 'de',
}: {
    theme?: FeatureHeroThemeKey;
    title?: string;
    description?: string;
    items: { icon: LucideIcon; title: string; text: string }[];
    market?: SiteMarket;
}) {
    const t = featureHeroThemes[theme];
    title ??= getFeatureCommon(market).sections.understand;

    return (
        <section className={`${SECTION} bg-white`}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <FeatureSectionHeader title={title} description={description} market={market} />
                <div className={`grid gap-5 lg:gap-6 ${items.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'}`}>
                    {items.map((item) => (
                        <div
                            key={item.title}
                            className="tf-reveal group relative overflow-hidden rounded-3xl bg-gray-50 p-8 text-center transition-colors duration-300 hover:bg-indigo-50/60 md:text-left"
                        >
                            <div className={`relative mx-auto md:mx-0 mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-white ${t.accent} shadow-sm ring-1 ring-gray-900/5`}>
                                <item.icon className="h-6 w-6" />
                            </div>
                            <h3 className="relative text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                            <p className="relative text-gray-600 leading-relaxed">{item.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/** Schritte nebeneinander; die verbindende Linie wird beim Scrollen gezeichnet. */
export function FeatureHowItWorks({
    theme = 'indigo',
    title,
    description,
    steps,
    market = 'de',
}: {
    theme?: FeatureHeroThemeKey;
    title?: string;
    description?: string;
    steps: { title: string; text: string }[];
    market?: SiteMarket;
}) {
    const t = featureHeroThemes[theme];
    title ??= getFeatureCommon(market).sections.howItWorks;

    return (
        <section className={`${SECTION} bg-indigo-50/70`}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <FeatureSectionHeader title={title} description={description} market={market} />
                <ol className={`relative grid gap-x-10 gap-y-10 ${steps.length === 4 ? 'md:grid-cols-4' : 'md:grid-cols-3'}`}>
                    {/* Linie von der Mitte des ersten bis zur Mitte des letzten Schritts */}
                    <span
                        className={`pointer-events-none absolute top-6 hidden h-0.5 rounded-full bg-indigo-200 md:block ${
                            steps.length === 4 ? 'left-[12.5%] right-[12.5%]' : 'left-[16.67%] right-[16.67%]'
                        }`}
                        aria-hidden="true"
                    >
                        <span className="tf-ui-progress block h-full w-full rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500" />
                    </span>
                    {steps.map((step, i) => (
                        <li key={step.title} className="tf-reveal group relative text-center">
                            <div className={`relative z-10 mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-gray-950 text-lg text-white font-bold ring-8 ring-indigo-50 transition-transform duration-300 group-hover:scale-110`}>
                                {i + 1}
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                            <p className="text-gray-600 leading-relaxed max-w-xs mx-auto">{step.text}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

/** Funktionsliste als Kartenraster: Icon und Titel in einer Zeile, Stichpunkte als leise Zeile darunter. */
export function FeatureCards({
    theme = 'indigo',
    title,
    description,
    items,
    market = 'de',
}: {
    theme?: FeatureHeroThemeKey;
    title?: string;
    description?: string;
    items: { icon: LucideIcon; title: string; text: string; points?: string[] }[];
    market?: SiteMarket;
}) {
    const t = featureHeroThemes[theme];
    title ??= getFeatureCommon(market).sections.cards;

    return (
        <section className={`${SECTION} bg-white`}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <FeatureSectionHeader title={title} description={description} market={market} />
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {items.map((item) => (
                        <article
                            key={item.title}
                            className="tf-reveal group rounded-3xl bg-gray-50 p-7 transition-colors duration-300 hover:bg-indigo-50/60"
                        >
                            <div className="flex items-center gap-3 mb-3">
                                <span className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white ${t.accent} shadow-sm ring-1 ring-gray-900/5`}>
                                    <item.icon className="h-5 w-5" />
                                </span>
                                <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                            </div>
                            <p className="text-gray-600 leading-relaxed">{item.text}</p>
                            {item.points && item.points.length > 0 && (
                                <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm text-gray-500">
                                    {item.points.map((p) => (
                                        <li key={p} className="flex items-center gap-1.5">
                                            <Check className="h-3.5 w-3.5 text-indigo-600 flex-shrink-0" strokeWidth={2.5} />
                                            <span>{p}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

/** Echter App-Screenshot im Fensterrahmen – wenn der Hero eine animierte Szene statt des Bildes zeigt. */
export function FeatureScreenshot({
    eyebrow,
    image,
    framed = true,
}: {
    eyebrow: string;
    image: { src: string; alt: string; width?: number; height?: number };
    /** Fensterleiste nur bei App-Screenshots, nicht bei Fotos */
    framed?: boolean;
}) {
    return (
        <section className="relative overflow-hidden bg-white py-16 sm:py-20">
            <div
                className="pointer-events-none absolute inset-x-0 top-1/3 h-2/3 bg-[radial-gradient(48rem_24rem_at_50%_30%,rgba(99,102,241,0.10),transparent_70%)]"
                aria-hidden="true"
            />
            <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                <p className="mb-6 text-center text-sm font-semibold text-gray-500">{eyebrow}</p>
                <figure className="tf-reveal group overflow-hidden rounded-2xl bg-white shadow-[0_40px_90px_-40px_rgba(30,27,75,0.45)] ring-1 ring-gray-900/5">
                    {framed && (
                        <div className="flex items-center gap-1.5 border-b border-gray-100 bg-gray-50/80 px-4 py-2.5" aria-hidden="true">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                            <span className="ml-3 h-5 flex-1 rounded-md bg-white ring-1 ring-gray-200/80 sm:max-w-xs" />
                        </div>
                    )}
                    <div className="overflow-hidden">
                        <Image
                            src={image.src}
                            alt={image.alt}
                            width={image.width ?? 1600}
                            height={image.height ?? 1000}
                            sizes="(max-width: 1024px) 100vw, 64rem"
                            className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.015]"
                        />
                    </div>
                    <figcaption className="sr-only">{image.alt}</figcaption>
                </figure>
            </div>
        </section>
    );
}

/** Lange Funktionslisten als ruhige Checkliste in Spalten, ohne Kästen. */
export function FeatureChecklist({
    title,
    description,
    items,
    tone = 'white',
    market = 'de',
}: {
    title: string;
    description?: string;
    items: string[];
    tone?: 'white' | 'gray';
    market?: SiteMarket;
}) {
    return (
        <section className={`${SECTION} ${tone === 'gray' ? 'bg-gray-50' : 'bg-white'}`}>
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <FeatureSectionHeader title={title} description={description} market={market} />
                <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-4">
                    {items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-gray-700">
                            <Check className="h-5 w-5 text-indigo-600 flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

export function FeatureFaq({
    title,
    items,
    market = 'de',
}: {
    title?: string;
    items: { question: string; answer: string }[];
    market?: SiteMarket;
}) {
    if (items.length === 0) return null;
    title ??= getFeatureCommon(market).sections.faq;

    return (
        <section className={`${SECTION} bg-white`}>
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <FeatureSectionHeader title={title} market={market} />
                <div className="divide-y divide-gray-200 border-y border-gray-200">
                    {items.map((faq) => (
                        <details key={faq.question} className="group">
                            <summary className="cursor-pointer list-none py-5 font-semibold text-gray-900 flex items-center justify-between gap-6 hover:text-gray-950 transition-colors">
                                <h3 className="text-base font-semibold">{faq.question}</h3>
                                <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-gray-200 text-gray-400 text-lg leading-none group-open:rotate-45 transition-transform">+</span>
                            </summary>
                            <div className="pb-6 pr-12 text-gray-600 leading-relaxed">
                                {faq.answer}
                            </div>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function FeatureRelated({
    title,
    description,
    items,
    market = 'de',
}: {
    title?: string;
    description?: string;
    items: { href: string; title: string; description: string }[];
    market?: SiteMarket;
}) {
    if (items.length === 0) return null;
    title ??= getFeatureCommon(market).sections.related;

    return (
        <section className="py-16 sm:py-20 bg-gray-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8 text-center">
                    <h2 className="text-2xl font-bold tracking-[-0.02em] text-gray-950">{title}</h2>
                    {description && <p className="mt-2 text-gray-600 max-w-2xl mx-auto">{description}</p>}
                </div>
                <div className={`grid gap-4 ${items.length >= 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2 max-w-3xl mx-auto'}`}>
                    {items.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="group flex items-center justify-between gap-4 rounded-2xl bg-white px-5 py-4 ring-1 ring-gray-200 transition-all hover:ring-gray-950"
                        >
                            <span>
                                <h3 className="text-base font-semibold text-gray-900">{item.title}</h3>
                                <span className="block text-sm text-gray-500">{item.description}</span>
                            </span>
                            <ArrowRight className="h-4 w-4 flex-shrink-0 text-gray-300 transition-colors group-hover:translate-x-0.5 group-hover:text-gray-950" />
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

/** Abschluss im Stil der Startseite: eine ruhige Fläche mit Verlauf statt Vollfarbe. */
export function FeaturePageCta({
    theme: _theme = 'indigo',
    title,
    description,
    primaryLabel,
    primaryHref,
    secondaryLabel,
    secondaryHref,
    secondaryExternal = false,
    market = 'de',
}: {
    theme?: FeatureHeroThemeKey;
    title: string;
    description: string;
    primaryLabel?: string;
    primaryHref?: string;
    secondaryLabel?: string;
    secondaryHref?: string;
    secondaryExternal?: boolean;
    market?: SiteMarket;
}) {
    const common = getFeatureCommon(market).pageCta;
    primaryLabel ??= common.primary;
    primaryHref ??= APP_REGISTER_BY_MARKET[market];
    secondaryLabel ??= common.secondary;
    secondaryHref ??= resolveHrefOrHome(market, common.secondaryHref);
    const secondaryClass =
        'inline-flex items-center justify-center rounded-full px-7 py-3.5 text-[15px] font-semibold text-white ring-1 ring-white/30 transition-colors hover:ring-white';
    return (
        <section className={`${SECTION} bg-white`}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative overflow-hidden rounded-[2rem] bg-gray-950 px-6 py-16 text-center sm:px-12 sm:py-20">
                    <div
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_70%_at_20%_110%,rgba(99,102,241,0.55),transparent_60%),radial-gradient(45%_60%_at_85%_-10%,rgba(217,70,239,0.45),transparent_60%)]"
                        aria-hidden="true"
                    />
                    <h2 className="relative text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-white mb-5 hyphens-none" lang={htmlLangTags[market]}>
                        {title}
                    </h2>
                    <p className="relative text-lg text-white/70 mb-9 leading-relaxed max-w-2xl mx-auto">{description}</p>
                    <div className="relative flex flex-col sm:flex-row gap-3 justify-center">
                        <a
                            href={primaryHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-gray-950 transition-colors hover:bg-gray-100"
                        >
                            {primaryLabel}
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </a>
                        {secondaryExternal ? (
                            <a href={secondaryHref} target="_blank" rel="noopener noreferrer" className={secondaryClass}>
                                {secondaryLabel}
                            </a>
                        ) : (
                            <Link href={secondaryHref} className={secondaryClass}>
                                {secondaryLabel}
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

export function FeatureContentBlock({ children }: { children: ReactNode }) {
    return (
        <section className={`${SECTION} bg-white`}>
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-gray prose-lg prose-headings:hyphens-none prose-headings:tracking-tight">
                {children}
            </div>
        </section>
    );
}
