import type { InvoicesContent } from "./types";
import { invoicesDe } from "./de";

/** Die Rechnungen-App gibt es nur für Deutschland und Österreich, deshalb nur deutsche Inhalte. */
export function getInvoicesContent(): InvoicesContent {
  return invoicesDe;
}

export type { InvoicesContent } from "./types";
