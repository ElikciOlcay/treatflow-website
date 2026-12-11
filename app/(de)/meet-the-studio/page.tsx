import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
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

/** Übersicht aller „Meet the Studio“-Folgen, neueste zuerst. Daten: app/site/content/meet-the-studio.ts */
export default function MeetTheStudioPage() {
  const registerUrl = APP_REGISTER_BY_MARKET.de;

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <Navigation />

      {/* Hero */}
      <section className="bg-[radial-gradient(50rem_30rem_at_85%_10%,rgba(99,102,241,0.12),transparent_65%)] pb-12 pt-32 lg:pb-16 lg:pt-40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-indigo-600">Meet the Studio</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-gray-950 sm:text-6xl">
            Echte Studios. <span className="text-indigo-600">Echte Gespräche.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600">
            In unserer Interview-Reihe erzählen Inhaberinnen von Kosmetikstudios und ästhetischen Praxen, wie ihr Alltag
            vor Treatflow aussah – und was sich seitdem verändert hat. Ungeschönt und in ihren eigenen Worten.
          </p>
        </div>
      </section>

      {/* Folgen */}
      <section className="pb-20 lg:pb-28">
        <div className="mx-auto max-w-6xl space-y-20 px-4 sm:px-6 lg:space-y-28">
          {meetTheStudioEpisodes.map((episode, i) => (
            <article
              key={episode.video.src}
              id={`folge-${String(episode.episode).padStart(2, "0")}`}
              className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : undefined}>
                <StoryVideo
                  src={episode.video.src}
                  poster={episode.video.poster}
                  posterAlt={episode.video.posterAlt}
                  playLabel={episode.video.playLabel}
                />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-indigo-600">{episode.kicker}</p>
                <h2 className="mt-4 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-gray-950 sm:text-4xl">{episode.title}</h2>
                <p className="mt-5 text-lg leading-relaxed text-gray-600">{episode.text}</p>
                <ul className="mt-7 space-y-3">
                  {episode.points.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-gray-700">
                      <Check className="mt-1 h-4 w-4 flex-shrink-0 text-indigo-600" strokeWidth={2.5} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-7 border-l-2 border-indigo-600 pl-4 text-sm font-medium text-gray-950">{episode.person}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-950 py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">Schreib die nächste Folge mit uns.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-300">
            Teste Treatflow 14 Tage kostenlos – oder lass dir in einer kurzen Demo zeigen, wie dein Studio damit arbeiten würde.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
              href={demoBookingUrl("de") ?? "/demo"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full px-6 py-3.5 text-[15px] font-semibold text-white ring-1 ring-white/30 transition-all hover:ring-white/60"
            >
              Demo buchen
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
