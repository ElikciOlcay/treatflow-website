import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BellRing,
  CalendarCheck,
  Check,
  CreditCard,
  GraduationCap,
  Headphones,
  Lightbulb,
  MapPin,
  MoveRight,
  Receipt,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  UserRoundCheck,
  type LucideIcon,
} from "lucide-react";
import FAQSection from "@/app/components/FAQSection";
import HomeSeoLinks from "@/app/components/home/HomeSeoLinks";
import { featureAvailable, filterByFeature } from "@/app/i18n/feature-availability";
import { APP_REGISTER_BY_MARKET, demoBookingUrl } from "@/app/i18n/market-access";
import { resolveHref } from "@/app/i18n/site-pages";
import type { HomeContent } from "@/app/site/content/home/types";
import type { HomeNeuContent, HomeNeuFeature, IndustryKey, SupportIcon, TrustIcon } from "@/app/site/content/home-neu/types";
import type { SiteMarket } from "@/app/site/content/shared";
import { BrowserFrame, PhoneFrame } from "./devices";
import { CountUp, Reveal } from "./motion";
import ReviewsAndFilm from "./ReviewsAndFilm";
import StoryVideo from "./StoryVideo";
import PricingNeu from "./PricingNeu";

/**
 * Startseite im neuen Design (große Produktbilder, ruhige Flächen, gezielte Bewegung).
 * Texte: app/site/content/home-neu/<lang>.ts. Preise, FAQ, Film und SEO-Links: home/<lang>.ts.
 * Bilder: /images/startseite/<lang>/ (Handy und Kasse gibt es nur mit deutscher Oberfläche).
 */

const industries: { key: IndustryKey; img: string; page: Parameters<typeof resolveHref>[1] }[] = [
  { key: "beauty", img: "/images/branchen/hero-kosmetikstudio.jpg", page: { page: "beauty-salon-software" } },
  { key: "aesthetic", img: "/images/branchen/hero-aesthetik.jpg", page: { page: "aesthetic-clinic-software" } },
  { key: "laser", img: "/images/startseite/fotos/laser-raum.jpg", page: { page: "laser-hair-removal-software" } },
  { key: "nails", img: "/images/branchen/hero-nagelstudio.jpg", page: { page: "nail-salon-software" } },
  { key: "lashes", img: "/images/branchen/hero-lash.jpg", page: { page: "lash-studio-software" } },
  { key: "pmu", img: "/images/branchen/hero-pmu.jpg", page: { page: "permanent-makeup-software" } },
  { key: "spa", img: "/images/branchen/hero-spa.jpg", page: { page: "spa-wellness-software" } },
  { key: "massage", img: "/images/branchen/hero-massage.jpg", page: { page: "massage-software" } },
  { key: "tattoo", img: "/images/branchen/hero-tattoo.jpg", page: { page: "tattoo-studio-software" } },
];

const trustIcons: Record<TrustIcon, LucideIcon> = {
  shield: ShieldCheck,
  map: MapPin,
  sparkles: Sparkles,
  receipt: Receipt,
  badge: BadgeCheck,
};

const supportIcons: Record<SupportIcon, LucideIcon> = {
  user: UserRoundCheck,
  truck: Truck,
  headphones: Headphones,
  graduation: GraduationCap,
  lightbulb: Lightbulb,
  shield: ShieldCheck,
};

function GradientWord({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
      {children}
    </span>
  );
}

function PrimaryButton({ href, children, dark = true }: { href: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold transition-all ${
        dark ? "bg-gray-950 text-white hover:bg-gray-800" : "bg-white text-gray-950 hover:bg-gray-100"
      }`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </a>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-gray-700">
          <Check className="mt-1 h-4 w-4 flex-shrink-0 text-indigo-600" strokeWidth={2.5} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function MoreLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link href={to} className="group mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-gray-950">
      {children}
      <MoveRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

function Toast({
  icon: Icon,
  tone,
  title,
  text,
  delay,
  className,
}: {
  icon: LucideIcon;
  tone: string;
  title: string;
  text: string;
  delay: number;
  className: string;
}) {
  return (
    <div
      style={{ animationDelay: `${delay}ms` }}
      className={`absolute z-20 hidden items-center gap-3 rounded-2xl bg-white/95 py-3 pl-3 pr-5 shadow-[0_20px_50px_-20px_rgba(30,27,75,0.45)] ring-1 ring-gray-900/5 backdrop-blur animate-toast-in motion-reduce:animate-none md:flex ${className}`}
    >
      <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${tone}`}>
        <Icon className="h-4 w-4" />
      </span>
      <span className="text-left">
        <span className="block text-[13px] font-semibold text-gray-950">{title}</span>
        <span className="block text-xs text-gray-500">{text}</span>
      </span>
    </div>
  );
}

/** Stimmungsfoto (Studio-Serie). Rein dekorativ, die Aussage tragen die App-Bilder darüber. */
function Photo({ src, className = "", sizes = "(max-width: 1024px) 100vw, 50vw" }: { src: string; className?: string; sizes?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-3xl bg-gray-100 ${className}`}>
      <Image src={src} alt="" fill sizes={sizes} className="object-cover" />
    </div>
  );
}

function FeatureVisual({ feature, market, img }: { feature: HomeNeuFeature; market: SiteMarket; img: (name: string) => string }) {
  const isDe = market === "de";
  if (feature.visual === "booking") {
    return (
      <Reveal className="relative pb-10 pr-4 sm:pr-8">
        <Photo src="/images/startseite/fotos/erinnerung-cafe.jpg" className="aspect-[4/3.4] sm:aspect-[4/3]" />
        {isDe && feature.alts[1] ? (
          <PhoneFrame
            src="/images/startseite/de/handy-buchung.jpg"
            alt={feature.alts[1]}
            width={361}
            height={788}
            className="absolute -bottom-2 right-0 w-[34%] max-w-[200px]"
          />
        ) : (
          <BrowserFrame
            src={img("buchungsseite.jpg")}
            alt={feature.alts[0]}
            className="absolute -bottom-2 right-0 w-[62%]"
            sizes="(max-width: 1024px) 60vw, 30vw"
          />
        )}
      </Reveal>
    );
  }
  if (feature.visual === "records") {
    return (
      <Reveal className="relative pb-12 pl-4 sm:pl-8">
        <Photo src="/images/startseite/fotos/dokumentation.jpg" className="aspect-[4/3.4] sm:aspect-[4/3]" />
        <BrowserFrame
          src={img("kunden.jpg")}
          alt={feature.alts[0]}
          className="absolute -bottom-2 left-0 w-[64%]"
          sizes="(max-width: 1024px) 60vw, 30vw"
        />
      </Reveal>
    );
  }
  if (feature.visual === "forms") {
    return (
      <Reveal className="relative pb-10 pr-4 sm:pr-8">
        <Photo src="/images/startseite/fotos/formulare.jpg" className="aspect-[4/3.4] sm:aspect-[4/3]" />
        <BrowserFrame
          src={img("formulare.jpg")}
          alt={feature.alts[0]}
          className="absolute -bottom-2 right-0 w-[64%]"
          sizes="(max-width: 1024px) 60vw, 30vw"
        />
      </Reveal>
    );
  }
  // Kasse (nur DE): Foto „Bezahlen am Empfang“, Kasse als Fenster davor
  return (
    <Reveal className="relative pb-12 pr-4 sm:pr-8">
      <Photo src="/images/startseite/fotos/bezahlen-empfang.jpg" className="aspect-[4/3.4] sm:aspect-[4/3]" />
      <BrowserFrame
        src="/images/startseite/de/kasse.jpg"
        alt={feature.alts[0]}
        url="kasse.treatflow.io"
        width={1164}
        height={728}
        className="absolute -bottom-2 right-0 w-[50%]"
        sizes="(max-width: 1024px) 50vw, 25vw"
      />
      {feature.badge && (
        <div className="absolute left-4 top-4 hidden sm:flex items-center gap-3 rounded-2xl bg-white py-3 pl-3 pr-5 shadow-[0_20px_50px_-20px_rgba(30,27,75,0.45)] ring-1 ring-gray-900/5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <Receipt className="h-4 w-4" />
          </span>
          <span>
            <span className="block text-[13px] font-semibold text-gray-950">{feature.badge.title}</span>
            <span className="block text-xs text-gray-500">{feature.badge.text}</span>
          </span>
        </div>
      )}
    </Reveal>
  );
}

export default function NewHomePage({
  content,
  base,
  market,
}: {
  content: HomeNeuContent;
  base: HomeContent;
  market: SiteMarket;
}) {
  const registerUrl = APP_REGISTER_BY_MARKET[market];
  const demoUrl = demoBookingUrl(market);
  const isDe = market === "de";
  const img = (name: string) => `/images/startseite/${market}/${name}`;
  const features = filterByFeature(content.features, market);
  const trust = filterByFeature(content.trust, market);
  const support = filterByFeature(content.support.items, market);
  const contactHref = resolveHref(market, { page: "contact" });
  const addonHref = base.pricing.addon && featureAvailable("pos", market) ? resolveHref(market, base.pricing.addon.link.href) : null;
  const industryTiles = industries.flatMap((item) => {
    const href = resolveHref(market, item.page);
    return href ? [{ ...item, href, label: content.industries.items[item.key] }] : [];
  });
  const [t1, t2, t3] = content.hero.toasts;

  return (
    <main className="overflow-x-clip">
      {/* 1. Hero */}
      <section className="relative pt-28 lg:pt-32">
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="mb-7 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm text-gray-700 ring-1 ring-gray-200">
            <span className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </span>
            <span>
              <strong className="font-semibold text-gray-950">{isDe ? "4,6" : "4.6"}</strong> {content.hero.rating}
              <span className="hidden sm:inline"> · {content.hero.trust}</span>
            </span>
          </span>
          <h1 className="text-[2.6rem] font-bold leading-[1.04] tracking-[-0.035em] text-gray-950 sm:text-6xl lg:text-7xl">
            {content.hero.titleBefore} <GradientWord>{content.hero.titleHighlight}</GradientWord>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 sm:text-xl">{content.hero.subtitle}</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <PrimaryButton href={registerUrl}>{content.hero.primaryCta}</PrimaryButton>
            {demoUrl && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-gray-950 ring-1 ring-gray-300 transition-colors hover:ring-gray-950"
              >
                {content.hero.demoCta}
              </a>
            )}
          </div>
          <p className="mt-5 text-sm text-gray-500">{content.hero.checks}</p>
        </div>

        <div className="relative mt-14 lg:mt-16">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[38%]" aria-hidden="true">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-500" />
            <div className="absolute inset-0 bg-[radial-gradient(60%_80%_at_15%_20%,rgba(56,189,248,0.55),transparent_60%),radial-gradient(50%_70%_at_90%_10%,rgba(244,114,182,0.6),transparent_60%)]" />
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-transparent" />
          </div>

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
            <div className="relative animate-toast-in motion-reduce:animate-none" style={{ animationDelay: "150ms" }}>
              <BrowserFrame src={img("kalender.jpg")} alt={content.hero.alts.calendar} priority sizes="(max-width: 1200px) 100vw, 1100px" />
              {isDe && (
                <PhoneFrame
                  src="/images/startseite/de/handy-uebersicht.jpg"
                  alt={content.hero.alts.phone}
                  width={416}
                  height={898}
                  priority
                  className="absolute -bottom-8 right-2 w-[30%] max-w-[250px] sm:right-6 lg:-right-8 lg:w-[22%]"
                />
              )}
              <Toast icon={CalendarCheck} tone="bg-indigo-50 text-indigo-600" title={t1.title} text={t1.text} delay={900} className="-left-6 top-[22%] lg:-left-14" />
              <Toast icon={BellRing} tone="bg-emerald-50 text-emerald-600" title={t2.title} text={t2.text} delay={1700} className="-left-4 top-[58%] lg:-left-20" />
              <Toast icon={CreditCard} tone="bg-fuchsia-50 text-fuchsia-600" title={t3.title} text={t3.text} delay={2500} className="-top-6 right-[26%] lg:right-[20%]" />
            </div>
          </div>

          <div className="relative mx-auto grid max-w-5xl grid-cols-2 gap-y-10 px-4 pb-20 pt-20 text-center text-white sm:px-6 lg:grid-cols-4 lg:pb-24 lg:pt-24">
            {content.stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl font-bold tracking-tight sm:text-5xl">
                  {stat.value === 0 ? (
                    `${stat.prefix ?? ""}0${stat.suffix ?? ""}`
                  ) : (
                    <CountUp
                      to={stat.value}
                      decimals={stat.decimals}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      locale={isDe ? "de-DE" : "en-US"}
                    />
                  )}
                </div>
                <div className="mt-1 text-sm text-white/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Branchen */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-bold tracking-[-0.03em] text-gray-950 sm:text-5xl">{content.industries.title}</h2>
            <p className="mt-5 text-lg text-gray-600">{content.industries.subtitle}</p>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {industryTiles.map((item, i) => (
              <Reveal key={item.key} delay={(i % 3) * 90}>
                <Link href={item.href} className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100 sm:rounded-3xl">
                  <Image
                    src={item.img}
                    alt={`${content.industries.altPrefix} ${item.label}`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-gray-950/75 via-gray-950/10 to-transparent" />
                  <span className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-base font-semibold text-white sm:bottom-5 sm:left-6 sm:right-6 sm:text-xl">
                    {item.label}
                    <ArrowRight className="h-5 w-5 -translate-x-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm font-medium text-gray-500">
            {trust.map(({ icon, label }) => {
              const Icon = trustIcons[icon];
              return (
                <span key={label} className="inline-flex items-center gap-2">
                  <Icon className="h-4 w-4 text-gray-400" />
                  {label}
                </span>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Drei Säulen */}
      <section className="bg-indigo-50/70 py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="max-w-2xl text-4xl font-bold tracking-[-0.03em] text-gray-950 sm:text-5xl">{content.pillars.title}</h2>
              <p className="mt-4 max-w-2xl text-lg text-gray-600">{content.pillars.subtitle}</p>
            </div>
            <Reveal>
              <Photo src="/images/startseite/fotos/empfang.jpg" className="aspect-[16/10]" />
            </Reveal>
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {content.pillars.items.map((p, i) => (
              <div key={p.title} className="border-t border-indigo-200 pt-6">
                <div className="mb-3 text-sm font-semibold text-indigo-600">0{i + 1}</div>
                <h3 className="text-xl font-semibold text-gray-950">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-gray-600">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Funktionen im Wechsel */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-6xl space-y-28 px-4 sm:px-6 lg:space-y-40">
          {features.map((feature, i) => {
            const href = resolveHref(market, feature.href);
            const imageFirst = i % 2 === 1;
            return (
              <div key={feature.visual} className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                <div className={imageFirst ? "lg:order-last" : ""}>
                  <h2 className="text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-gray-950 sm:text-5xl">
                    {feature.titleBefore} <GradientWord>{feature.titleHighlight}</GradientWord>
                    {feature.titleAfter}
                  </h2>
                  <p className="mt-5 text-lg text-gray-600">{feature.subtitle}</p>
                  <div className="mt-8">
                    <CheckList items={feature.bullets} />
                  </div>
                  {href && <MoreLink to={href}>{feature.more}</MoreLink>}
                </div>
                <FeatureVisual feature={feature} market={market} img={img} />
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Bewertungen & Film */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="mb-12 max-w-2xl">
            <h2 className="text-4xl font-bold tracking-[-0.03em] text-gray-950 sm:text-5xl">{content.reviews.title}</h2>
            <p className="mt-4 text-lg text-gray-600">{content.reviews.subtitle}</p>
          </Reveal>
          <ReviewsAndFilm
            reviews={content.reviews.items}
            starsLabel={content.reviews.starsLabel}
            film={
              base.video && content.reviews.film
                ? {
                    src: base.video.videoSrc,
                    poster: base.video.posterSrc,
                    alt: base.video.posterAlt,
                    ...content.reviews.film,
                  }
                : null
            }
          />
        </div>
      </section>

      {/* 5b. Kundenvideo „Meet the Studio“ (nur Deutsch) */}
      {isDe && content.customerStory && (
        <section className="py-20 lg:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
            <Reveal>
              <StoryVideo
                src={content.customerStory.video.src}
                poster={content.customerStory.video.poster}
                posterAlt={content.customerStory.video.posterAlt}
                playLabel={content.customerStory.video.playLabel}
              />
            </Reveal>
            <Reveal delay={120}>
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-indigo-600">{content.customerStory.kicker}</p>
              <h2 className="mt-4 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-gray-950 sm:text-4xl">{content.customerStory.title}</h2>
              <p className="mt-5 text-lg leading-relaxed text-gray-600">{content.customerStory.text}</p>
              <div className="mt-7">
                <CheckList items={content.customerStory.points} />
              </div>
              <p className="mt-7 border-l-2 border-indigo-600 pl-4 text-sm font-medium text-gray-950">{content.customerStory.person}</p>
              <div className="mt-8">
                <PrimaryButton href={registerUrl}>{content.customerStory.cta}</PrimaryButton>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* 6. Betreuung */}
      <section className="bg-gray-50 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="max-w-2xl text-4xl font-bold tracking-[-0.03em] text-gray-950 sm:text-5xl">{content.support.title}</h2>
              <p className="mt-4 max-w-2xl text-lg text-gray-600">{content.support.subtitle}</p>
            </div>
            <Reveal>
              <Photo src="/images/startseite/fotos/betreuung.jpg" className="aspect-[16/10]" />
            </Reveal>
          </div>
          <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {support.map(({ icon, title, text }) => {
              const Icon = supportIcons[icon];
              return (
                <div key={title}>
                  <Icon className="mb-4 h-6 w-6 text-indigo-600" />
                  <h3 className="text-lg font-semibold text-gray-950">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-gray-600">{text}</p>
                </div>
              );
            })}
          </div>
          <div className={`mt-14 grid gap-4 ${demoUrl && contactHref ? "md:grid-cols-2" : ""}`}>
            {demoUrl && (
              <a href={demoUrl} target="_blank" rel="noopener noreferrer" className="group rounded-3xl bg-white p-7 ring-1 ring-gray-200 transition-shadow hover:shadow-lg">
                <h3 className="text-lg font-semibold text-gray-950">{content.support.demo.title}</h3>
                <p className="mt-2 text-[15px] text-gray-600">{content.support.demo.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gray-950">
                  {content.support.demo.cta} <MoveRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            )}
            {contactHref && (
              <Link href={contactHref} className="group rounded-3xl bg-white p-7 ring-1 ring-gray-200 transition-shadow hover:shadow-lg">
                <h3 className="text-lg font-semibold text-gray-950">{content.support.contact.title}</h3>
                <p className="mt-2 text-[15px] text-gray-600">{content.support.contact.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gray-950">
                  {content.support.contact.cta} <MoveRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* 7. Preise & FAQ */}
      <PricingNeu labels={content.pricing} plans={base.pricing} addonHref={addonHref} registerUrl={registerUrl} market={market} />
      <FAQSection content={base.faq} market={market} />

      {/* 8. Abschluss */}
      <section className="px-4 pb-24 sm:px-6">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gray-950 px-6 py-20 text-center sm:px-12 lg:py-28">
          <Image src="/images/startseite/fotos/studio.jpg" alt="" fill sizes="(max-width: 1200px) 100vw, 1150px" className="object-cover opacity-30" />
          <div className="pointer-events-none absolute inset-0 bg-gray-950/55" aria-hidden="true" />
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_70%_at_20%_110%,rgba(99,102,241,0.55),transparent_60%),radial-gradient(45%_60%_at_85%_-10%,rgba(217,70,239,0.45),transparent_60%)]"
            aria-hidden="true"
          />
          <div className="relative">
            <h2 className="mx-auto max-w-3xl text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">{content.cta.title}</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">{content.cta.subtitle}</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <PrimaryButton href={registerUrl} dark={false}>
                {content.cta.primary}
              </PrimaryButton>
              {demoUrl && (
                <a
                  href={demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full px-6 py-3.5 text-[15px] font-semibold text-white ring-1 ring-white/30 transition-colors hover:ring-white"
                >
                  {content.cta.demo}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <HomeSeoLinks content={base.seo} market={market} />
    </main>
  );
}
