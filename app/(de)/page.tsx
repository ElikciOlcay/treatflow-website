import type { Metadata } from "next";
import Navigation from "@/app/components/Navigation";
import Footer from "@/app/components/Footer";
import NewHomePage from "@/app/components/home-neu/NewHomePage";
import HomeSchemas from "@/app/components/home/HomeSchemas";
import { buildHreflangAlternates, withDeOpenGraph } from "@/app/i18n/seo";
import { homeDe } from "@/app/site/content/home/de";
import { homeNeuDe } from "@/app/site/content/home-neu/de";
import { meetTheStudioVideoSchema } from "@/app/site/content/meet-the-studio";

export const metadata: Metadata = withDeOpenGraph("home", {
  title: homeDe.meta.title,
  description: homeDe.meta.description,
  alternates: {
    canonical: "https://www.treatflow.io",
    ...buildHreflangAlternates("home"),
  },
  openGraph: {
    title: homeDe.meta.title,
    description:
      "Terminkalender, Online-Buchungen, digitale Kundenkartei, Formulare und Behandlungsdokumentation – alles in einer App. Bereits von 500+ Studios getestet. DSGVO-konform.",
    url: "https://www.treatflow.io",
    locale: "de_DE",
    type: "website",
    siteName: "Treatflow",
    images: [
      {
        url: "https://www.treatflow.io/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Treatflow - Kosmetikstudio Software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeDe.meta.title,
    description:
      "Terminkalender, Online-Buchungen, digitale Kundenkartei, Formulare und Behandlungsdokumentation – alles in einer App.",
    images: ["https://www.treatflow.io/images/og-image.png"],
  },
});

/** VideoObjects für die Kundeninterviews „Meet the Studio“ (nur DE). */
const videoSchemas = (homeNeuDe.customerStories?.items ?? []).map(meetTheStudioVideoSchema);

/** Deutsche Startseite. Sektionen: NewHomePage, Texte: home-neu/de.ts (+ Preise/FAQ/SEO aus home/de.ts) */
export default function Home() {
  return (
    <>
      <HomeSchemas content={homeDe} market="de" />
      {videoSchemas.map((schema) => (
        <script key={schema.name} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <div className="min-h-screen bg-white">
        <Navigation />
        <NewHomePage content={homeNeuDe} base={homeDe} market="de" />
        <Footer />
      </div>
    </>
  );
}
