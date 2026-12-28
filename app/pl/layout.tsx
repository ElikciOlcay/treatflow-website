import RootDocument from "@/app/components/RootDocument";
import { marketLayoutMetadata } from "@/app/i18n/market-metadata";
import { rootViewport } from "@/app/root-metadata";

export const metadata = marketLayoutMetadata("pl");
export const viewport = rootViewport;

/** Eigene Seiten unter /pl, die nicht über [market] laufen (Beispiel-Formulare unter /pl/try-forms). */
export default function PolishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument lang="pl">{children}</RootDocument>;
}
