'use client';

import { CheckCircle, X, Star, ArrowRight, Receipt } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { featureAvailable } from "@/app/i18n/feature-availability";
import { APP_REGISTER_BY_MARKET } from "@/app/i18n/market-access";
import { resolveHref } from "@/app/i18n/site-pages";
import { homeDe } from "@/app/site/content/home/de";
import type { PricingContent } from "@/app/site/content/home/types";
import { gatedTexts, type SiteMarket } from "@/app/site/content/shared";

/**
 * Einheit hinter dem Preis ("/Monat"). Der Schrägstrich steht bewusst nicht in den Textdaten:
 * als Wert wie "/Monat" landet er im ausgelieferten Seiten-Payload und Google liest ihn als Link (404).
 */
function perUnit(unit: string): string {
  return `/${unit.replace(/^\//, "")}`;
}

/** Preisblock (Basic/Booking + DACH-Kassen-Add-on). Ohne Props = deutsche Seite. */
export default function PricingSection({
  content = homeDe.pricing,
  market = "de",
  headingLevel = "h2",
}: {
  content?: PricingContent;
  market?: SiteMarket;
  /** Auf der Preisseite ist der Block die Hauptüberschrift (h1). */
  headingLevel?: "h1" | "h2";
} = {}) {
  const Heading = headingLevel;
  const [isYearly, setIsYearly] = useState(false);
  const registerUrl = APP_REGISTER_BY_MARKET[market];
  const { basic, booking, addon } = content;
  const showAddon = addon && (!addon.feature || featureAvailable(addon.feature, market));
  const addonHref = showAddon ? resolveHref(market, addon.link.href) : null;

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm mb-4 bg-white text-gray-700 ring-1 ring-gray-200 font-medium">
            <Star className="h-4 w-4 fill-current" />
            {content.eyebrow}
          </div>
          <Heading className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            {content.titleBefore}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{content.titleHighlight}</span>
          </Heading>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {content.subtitle}
          </p>
        </div>

        {/* Pricing Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-100 p-1 rounded-xl flex">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-300 ${!isYearly
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
                }`}
            >
              {content.monthly}
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-300 relative ${isYearly
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
                }`}
            >
              {content.yearly}
              <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                {content.saveBadge}
              </span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Basic Plan */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-indigo-300 hover:shadow-lg transition-all duration-300">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{basic.name}</h3>
              <div className="text-4xl font-bold text-gray-900 mb-1">
                {isYearly ? (
                  <>{basic.yearlyPrice}<span className="text-lg text-gray-600">{perUnit(content.perYear)}</span></>
                ) : (
                  <>{basic.monthlyPrice}<span className="text-lg text-gray-600">{perUnit(content.perMonth)}</span></>
                )}
              </div>
              {isYearly && (
                <p className="text-sm text-green-600 font-medium">
                  {basic.yearlyHint}
                </p>
              )}
              <p className="text-xs text-gray-500 mt-1">{content.vatNote}</p>
              <p className="text-sm text-gray-500 mt-2">{basic.description}</p>
            </div>

            <ul className="space-y-3 mb-6">
              {gatedTexts(basic.included, market).map((item) => (
                <li key={item} className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{item}</span>
                </li>
              ))}
              {gatedTexts(basic.excluded, market).map((item) => (
                <li key={item} className="flex items-start">
                  <X className="h-4 w-4 text-gray-400 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-400 text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <a
              href={registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-gray-900 text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition-all duration-300 flex items-center justify-center"
            >
              {basic.cta}
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </div>

          {/* Booking Plan - Featured */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-4 right-4 bg-white text-indigo-600 text-xs font-bold px-3 py-1 rounded-full">
              {booking.popular}
            </div>

            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold mb-2">{booking.name}</h3>
              <div className="text-4xl font-bold mb-1">
                {isYearly ? (
                  <>{booking.yearlyPrice}<span className="text-lg text-indigo-200">{perUnit(content.perYear)}</span></>
                ) : (
                  <>{booking.monthlyPrice}<span className="text-lg text-indigo-200">{perUnit(content.perMonth)}</span></>
                )}
              </div>
              {isYearly && (
                <p className="text-sm text-green-300 font-medium">
                  {booking.yearlyHint}
                </p>
              )}
              <p className="text-xs text-indigo-200 mt-1">{content.vatNote}</p>
              <p className="text-sm text-indigo-200 mt-2">{booking.description}</p>
            </div>

            <ul className="space-y-3 mb-6">
              {gatedTexts(booking.included, market).map((item) => (
                <li key={item} className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-green-300 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <a
              href={registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-white text-indigo-600 py-3 rounded-xl font-bold hover:bg-gray-50 transition-all duration-300 flex items-center justify-center"
            >
              {booking.cta}
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Add-on: Kasse (nur DACH) */}
        {showAddon && addon && (
          <div className="max-w-4xl mx-auto mt-8">
            <div className="relative rounded-2xl p-[2px] bg-gradient-to-r from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/20">
              <span className="absolute -top-3 left-6 z-10 inline-flex items-center gap-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                <Star className="h-3 w-3 fill-current" />
                {addon.badge}
              </span>
              <div className="bg-white rounded-[14px] p-6 sm:p-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                      <Receipt className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-2xl font-bold text-gray-900">{addon.name}</h3>
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-white text-gray-700 ring-1 ring-gray-200 font-medium">
                          {addon.tag}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 max-w-md">
                        {addon.description}
                      </p>
                    </div>
                  </div>
                  <div className="md:text-right flex-shrink-0">
                    <div className="text-4xl font-bold text-gray-900">
                      {isYearly ? (
                        <>{addon.yearlyPrice}<span className="text-base text-gray-600">{perUnit(content.perMonth)}</span></>
                      ) : (
                        <>{addon.monthlyPrice}<span className="text-base text-gray-600">{perUnit(content.perMonth)}</span></>
                      )}
                    </div>
                    <p className="text-xs text-gray-500">{addon.note}</p>
                    {addonHref && (
                      <Link
                        href={addonHref}
                        className="inline-flex items-center justify-center mt-3 bg-gray-950 text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-gray-800 transition-colors"
                      >
                        {addon.link.label}
                        <ArrowRight className="ml-1.5 h-4 w-4" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Info */}
        <div className="text-center mt-12">
          <div className="bg-gray-50 rounded-xl p-6 max-w-2xl mx-auto">
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              {content.trial.title}
            </h3>
            <p className="text-gray-600 mb-4 text-sm">
              {content.trial.text}
            </p>
            <div className="flex justify-center space-x-6 text-xs text-gray-500">
              {content.trial.points.map((point) => (
                <span key={point}>✓ {point}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
