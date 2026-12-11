"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronLeft, ChevronRight, MoveRight } from "lucide-react";
import type { HomeNeuCustomerStory } from "@/app/site/content/home-neu/types";
import StoryVideo from "./StoryVideo";

/** „Meet the Studio · Folge 03“ → „Folge 03“ */
const episodeLabel = (kicker: string) => kicker.split("·").pop()?.trim() ?? kicker;
/** „Vanessa Nikolaidis · Inhaberin, …“ → „Vanessa Nikolaidis“ */
const personName = (person: string) => person.split("·")[0].trim();

/**
 * Kundenvideos „Meet the Studio“.
 * Oben: Kopfzeile mit Folgenzahl und Folgen-Chips (macht sofort sichtbar, dass es mehrere Folgen gibt).
 * Mobil: wischbares Karussell, die nächste Karte ragt sichtbar ins Bild.
 * Desktop: eine Folge groß (Video links, Text rechts), Wechsel über Chips oder Pfeile.
 */
export default function CustomerStorySlider({
  stories,
  ctaHref,
  all,
  prevLabel,
  nextLabel,
}: {
  stories: HomeNeuCustomerStory[];
  ctaHref: string;
  all: { label: string; href: string };
  prevLabel: string;
  nextLabel: string;
}) {
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const count = stories.length;
  const story = stories[index];

  const cardCenter = (track: HTMLDivElement, c: HTMLElement) => c.offsetLeft - track.offsetLeft + c.clientWidth / 2;

  /** Folge i zeigen; mobil zusätzlich zur Karte scrollen */
  const goTo = (i: number) => {
    const next = (i + count) % count;
    setIndex(next);
    const track = trackRef.current;
    const card = track?.children[next] as HTMLElement | undefined;
    if (track && card && track.offsetParent !== null) {
      track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
    }
  };

  const onTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    const cards = Array.from(track.children) as HTMLElement[];
    let best = 0;
    cards.forEach((c, i) => {
      if (Math.abs(cardCenter(track, c) - center) < Math.abs(cardCenter(track, cards[best]) - center)) best = i;
    });
    if (best !== index) setIndex(best);
  };

  const ctaButtons = (
    <>
      <a
        href={ctaHref}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center justify-center gap-2 rounded-full bg-gray-950 px-6 py-3.5 text-[15px] font-semibold text-white transition-all hover:bg-gray-800"
      >
        {story.cta}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </a>
      <Link href={all.href} className="group inline-flex items-center gap-2 text-[15px] font-semibold text-gray-950">
        {all.label}
        <MoveRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </>
  );

  return (
    <div>
      {/* Kopfzeile mit Zähler und Pfeilen */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-indigo-600">Meet the Studio</p>
          <p className="mt-1 text-2xl font-bold tracking-[-0.02em] text-gray-950 sm:text-3xl">{count} Studios erzählen</p>
        </div>
        {count > 1 && (
          <div className="flex items-center gap-4">
            <span className="hidden text-sm font-medium tabular-nums text-gray-500 sm:inline">
              {index + 1} / {count}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                aria-label={prevLabel}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-950 ring-1 ring-gray-200 transition hover:ring-gray-400"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                aria-label={nextLabel}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-950 text-white transition hover:bg-gray-800"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Folgen-Chips */}
      {count > 1 && (
        <div className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0" role="tablist">
          {stories.map((s, i) => (
            <button
              key={s.video.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              onClick={() => goTo(i)}
              className={`flex shrink-0 items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-sm font-medium ring-1 transition ${
                i === index ? "bg-gray-950 text-white ring-gray-950" : "bg-white text-gray-700 ring-gray-200 hover:ring-gray-400"
              }`}
            >
              <span className="relative h-7 w-7 overflow-hidden rounded-full bg-gray-200">
                <Image src={s.video.poster} alt="" fill sizes="28px" className="object-cover object-[75%_50%]" />
              </span>
              <span className={i === index ? "text-indigo-300" : "text-indigo-600"}>{episodeLabel(s.kicker)}</span>
              <span>{personName(s.person)}</span>
            </button>
          ))}
        </div>
      )}

      {/* Mobil: wischbares Karussell, nächste Karte ragt ins Bild */}
      <div
        ref={trackRef}
        onScroll={onTrackScroll}
        className="-mx-4 mt-6 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] lg:hidden"
      >
        {stories.map((s) => (
          <div key={s.video.src} className="w-[86%] shrink-0 snap-start sm:w-[70%]">
            <StoryVideo src={s.video.src} poster={s.video.poster} posterAlt={s.video.posterAlt} playLabel={s.video.playLabel} />
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-indigo-600">{episodeLabel(s.kicker)}</p>
            <h2 className="mt-2 text-xl font-bold leading-snug tracking-[-0.02em] text-gray-950">{s.title}</h2>
            <p className="mt-2 text-sm font-medium text-gray-600">{s.person}</p>
          </div>
        ))}
      </div>
      {count > 1 && (
        <div className="mt-4 flex items-center gap-2 lg:hidden">
          {stories.map((s, i) => (
            <span key={s.video.src} className={`h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-indigo-600" : "w-1.5 bg-gray-300"}`} />
          ))}
          <span className="ml-2 text-xs text-gray-500">Wischen für weitere Folgen</span>
        </div>
      )}
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 lg:hidden">{ctaButtons}</div>

      {/* Desktop: eine Folge groß */}
      <div className="mt-10 hidden items-center gap-16 lg:grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <StoryVideo
          key={story.video.src}
          src={story.video.src}
          poster={story.video.poster}
          posterAlt={story.video.posterAlt}
          playLabel={story.video.playLabel}
        />
        <div key={`text-${index}`}>
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-indigo-600">{story.kicker}</p>
          <h2 className="mt-4 text-4xl font-bold leading-[1.1] tracking-[-0.03em] text-gray-950">{story.title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-gray-600">{story.text}</p>
          <ul className="mt-7 space-y-3">
            {story.points.map((item) => (
              <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-gray-700">
                <Check className="mt-1 h-4 w-4 flex-shrink-0 text-indigo-600" strokeWidth={2.5} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-7 border-l-2 border-indigo-600 pl-4 text-sm font-medium text-gray-950">{story.person}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">{ctaButtons}</div>
        </div>
      </div>
    </div>
  );
}
