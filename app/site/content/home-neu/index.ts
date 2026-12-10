import type { SiteMarket } from "../shared";
import type { HomeNeuContent } from "./types";
import { homeNeuDe } from "./de";
import { homeNeuEn } from "./en";
import { homeNeuTr } from "./tr";
import { homeNeuNl } from "./nl";
import { homeNeuIt } from "./it";
import { homeNeuPl } from "./pl";
import { homeNeuEs } from "./es";
import { homeNeuFr } from "./fr";

const homeNeu: Record<SiteMarket, HomeNeuContent> = {
  de: homeNeuDe,
  en: homeNeuEn,
  tr: homeNeuTr,
  nl: homeNeuNl,
  it: homeNeuIt,
  pl: homeNeuPl,
  es: homeNeuEs,
  fr: homeNeuFr,
};

export function getHomeNeuContent(market: SiteMarket): HomeNeuContent {
  return homeNeu[market];
}

export type { HomeNeuContent } from "./types";
