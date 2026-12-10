import type { Metadata } from "next";
import RootDocument from "@/app/components/RootDocument";
import NotFoundView from "@/app/components/NotFoundView";

// Nötig, weil es mehrere Root-Layouts gibt (Deutsch, Sprach-Märkte, /en, /tr).
export const metadata: Metadata = {
  title: "Seite nicht gefunden · Page not found | Treatflow",
  robots: { index: false, follow: true },
};

/** 404 aller Sprachen; Texte und Sprache: NotFoundView (aus dem Pfad erkannt). */
export default function GlobalNotFound() {
  return (
    <RootDocument lang="de">
      <NotFoundView />
    </RootDocument>
  );
}
