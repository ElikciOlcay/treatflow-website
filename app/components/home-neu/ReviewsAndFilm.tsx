"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, Star } from "lucide-react";

import type { HomeNeuReview as Review } from "@/app/site/content/home-neu/types";

/**
 * Links der Produktfilm (lädt erst beim Klick), rechts laufen echte Google-Bewertungen
 * langsam durch. Beim Darüberfahren bleibt das Band stehen.
 */
export default function ReviewsAndFilm({
  reviews,
  film,
  starsLabel,
}: {
  reviews: Review[];
  film: { src: string; poster: string; alt: string; label: string; caption: string; sub: string } | null;
  starsLabel: string;
}) {
  const [playing, setPlaying] = useState(false);
  const loop = [...reviews, ...reviews];

  return (
    <div className={`grid grid-cols-1 gap-6 ${film ? "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]" : ""} lg:items-stretch`}>
      {film && (
      <div className="relative aspect-video overflow-hidden rounded-3xl bg-gray-900 lg:aspect-auto lg:min-h-[22rem]">
        {playing ? (
          <video src={film.src} poster={film.poster} controls autoPlay playsInline className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 text-left"
            aria-label={film.label}
          >
            <Image src={film.poster} alt={film.alt} fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            <span className="absolute inset-0 bg-gradient-to-t from-gray-950/70 via-gray-950/10 to-transparent" />
            <span className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-7 sm:left-7 sm:right-7">
              <span>
                <span className="block text-lg font-semibold text-white sm:text-xl">{film.caption}</span>
                <span className="block text-sm text-white/75">{film.sub}</span>
              </span>
              <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-white text-gray-950 shadow-xl transition-transform group-hover:scale-105">
                <Play className="ml-0.5 h-5 w-5 fill-current" />
              </span>
            </span>
          </button>
        )}
      </div>
      )}

      <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div className="flex w-max gap-4 animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {loop.map((review, i) => (
            <figure
              key={`${review.name}-${i}`}
              aria-hidden={i >= reviews.length}
              className="flex w-[18rem] flex-shrink-0 flex-col rounded-3xl bg-gray-50 p-6 ring-1 ring-gray-100 sm:w-[20rem]"
            >
              <div className="mb-4 flex text-amber-400" aria-label={starsLabel}>
                {[...Array(5)].map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mb-2 text-lg font-semibold leading-snug text-gray-950">{review.title}</p>
              <blockquote className="mb-6 flex-1 text-[15px] leading-relaxed text-gray-600">{review.text}</blockquote>
              <figcaption className="text-sm">
                <span className="block font-semibold text-gray-900">{review.name}</span>
                <span className="text-gray-500">{review.studio}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
