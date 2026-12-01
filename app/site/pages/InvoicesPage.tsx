import FeaturePage from "./FeaturePage";
import { getInvoicesContent } from "@/app/site/content/invoices";

/** Seite „invoices“ – nur Deutsch (/rechnungen), die App gibt es nur für Deutschland und Österreich. */
export default function InvoicesPage() {
  return <FeaturePage content={getInvoicesContent()} market="de" pageKey="invoices" theme="emerald" />;
}
