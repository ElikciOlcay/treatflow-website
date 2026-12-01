import type { SiteMarket } from "../shared";
import type { NewsletterContent } from "./types";
import { newsletterDe } from "./de";
import { newsletterEn } from "./en";
import { newsletterTr } from "./tr";
import { newsletterNl } from "./nl";
import { newsletterIt } from "./it";
import { newsletterPl } from "./pl";
import { newsletterEs } from "./es";
import { newsletterFr } from "./fr";

const content: Record<SiteMarket, NewsletterContent> = {
  de: newsletterDe,
  en: newsletterEn,
  tr: newsletterTr,
  nl: newsletterNl,
  it: newsletterIt,
  pl: newsletterPl,
  es: newsletterEs,
  fr: newsletterFr,
};

export function getNewsletterContent(market: SiteMarket): NewsletterContent {
  return content[market];
}

export type { NewsletterContent } from "./types";
