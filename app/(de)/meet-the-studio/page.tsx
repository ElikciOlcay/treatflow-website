import type { Metadata } from "next";
import { ArrowRight, Check, MapPin } from "lucide-react";
import Navigation from "@/app/components/Navigation";
import Footer from "@/app/components/Footer";
import StoryVideo from "@/app/components/home-neu/StoryVideo";
import { APP_REGISTER_BY_MARKET, demoBookingUrl } from "@/app/i18n/market-access";
import { meetTheStudioEpisodes, meetTheStudioVideoSchema } from "@/app/site/content/meet-the-studio";

const URL = "https://www.treatflow.io/meet-the-studio";
const TITLE = "Meet the Studio: Studios erzählen, wie sie mit Treatflow arbeiten";
const DESCRIPTION =
  "In „Meet the Studio“ sprechen Inhaberinnen von Kosmetikstudios und ästhetischen Praxen offen über ihren Alltag mit Treatflow – vom Umstieg bis zu Formularen, Doku und Kasse.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    locale: "de_DE",
    type: "website",
    siteName: "Treatflow",
    title: "Meet the Studio – Kundeninterviews | Treatflow",
    description: DESCRIPTION,
    url: URL,
    images: meetTheStudioEpisodes[0]
      ? [{ url: `https://www.treatflow.io${meetTheStudioEpisodes[0].video.poster}`, width: 1920, height: 1080, alt: meetTheStudioEpisodes[0].video.posterAlt }]
      : undefined,
  },
};

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Meet the Studio",
  itemListElement: meetTheStudioEpisodes.map((episode, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: meetTheStudioVideoSchema(episode),
  })),
};

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Übersicht aller „Meet the Studio“-Folgen als Karten-Raster, neueste zuerst.
 * Daten: app/site/content/meet-the-studio.ts
 */
export default function MeetTheStudioPage() {
  const registerUrl = APP_REGISTER_BY_MARKET.de;
  const demoUrl = demoBookingUrl("de") ?? "/demo";

  return (
    <div className="min-h-screen bg-gray-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <Navigation />

      {/* Kopf */}
      <section className="border-b border-gray-200/70 bg-white pb-10 pt-28 lg:pb-12 lg:pt-36">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-indigo-600">Meet the Studio</p>
            <h1 className="mt-3 text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-gray-950 sm:text-5xl">
              Echte Studios. <span className="text-indigo-600">Echte Gespräche.</span>
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              Inhaberinnen erzählen in kurzen Interviews, wie ihr Alltag mit Treatflow aussieht – in ihren eigenen Worten.
            </p>
          </div>
          <div className="flex items-center gap-3 text-sm font-medium text-gray-600">
            <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-indigo-700">{meetTheStudioEpisodes.length} Folgen</span>
            <span className="rounded-full bg-gray-100 px-3 py-1.5">je ca. 1,5 Minuten</span>
          </div>
        </div>
      </section>

      {/* Folgen als Karten */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3">
          {meetTheStudioEpisodes.map((episode) => (
            <article
              key={episode.video.src}
              id={`folge-${pad(episode.episode)}`}
              className="flex scroll-mt-28 flex-col overflow-hidden rounded-3xl bg-white p-3 shadow-sm ring-1 ring-gray-200/70"
            >
              <StoryVideo
                src={episode.video.src}
                poster={episode.video.poster}
                posterAlt={episode.video.posterAlt}
                playLabel={episode.video.playLabel}
              />
              <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                <div className="flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[0.1em]">
                  <span className="text-indigo-600">Folge {pad(episode.episode)}</span>
                  <span className="flex items-center gap-1 text-gray-500">
                    <MapPin className="h-3.5 w-3.5" />
                    {episode.city}
                  </span>
                </div>
                <h2 className="mt-3 text-lg font-bold leading-snug tracking-[-0.01em] text-gray-950">{episode.title}</h2>
                <p className="mt-2 text-sm font-medium text-gray-600">{episode.person}</p>
                <ul className="mt-5 space-y-2 border-t border-gray-100 pt-5">
                  {episode.points.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-gray-700">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-indigo-600" strokeWidth={2.5} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="pb-16 lg:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gray-950 px-6 py-10 sm:px-10 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">Schreib die nächste Folge mit uns.</h2>
              <p className="mt-2 text-gray-300">14 Tage kostenlos testen oder in einer kurzen Demo zeigen lassen, wie dein Studio damit arbeitet.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-gray-950 transition-all hover:bg-gray-100"
              >
                Kostenlos testen
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full px-6 py-3.5 text-[15px] font-semibold text-white ring-1 ring-white/30 transition-all hover:ring-white/60"
              >
                Demo buchen
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
