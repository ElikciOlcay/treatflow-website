import type { SiteMarket } from "../shared";
import type { StatisticsContent } from "./types";
import { statisticsDe } from "./de";
import { statisticsEn } from "./en";
import { statisticsTr } from "./tr";
import { statisticsNl } from "./nl";
import { statisticsIt } from "./it";
import { statisticsPl } from "./pl";
import { statisticsEs } from "./es";
import { statisticsFr } from "./fr";

const content: Record<SiteMarket, StatisticsContent> = {
  de: statisticsDe,
  en: statisticsEn,
  tr: statisticsTr,
  nl: statisticsNl,
  it: statisticsIt,
  pl: statisticsPl,
  es: statisticsEs,
  fr: statisticsFr,
};

export function getStatisticsContent(market: SiteMarket): StatisticsContent {
  return content[market];
}

export type { StatisticsContent } from "./types";
