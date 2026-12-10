"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

/**
 * Kundenvideo: zuerst nur das Vorschaubild mit Play-Button, das Video lädt erst beim Klick.
 * Untertitel sind im Video eingebrannt.
 */
export default function StoryVideo({
  src,
  poster,
  posterAlt,
  playLabel,
}: {
  src: string;
  poster: string;
  posterAlt: string;
  playLabel: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden rounded-3xl bg-gray-900 shadow-[0_40px_90px_-40px_rgba(30,27,75,0.45)] ring-1 ring-gray-900/5">
      {playing ? (
        <video
          src={src}
          poster={poster}
          controls
          playsInline
          autoPlay
          preload="none"
          className="absolute inset-0 h-full w-full bg-black object-contain"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={playLabel} className="group absolute inset-0">
          <Image
            src={poster}
            alt={posterAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
          <span className="absolute inset-0 bg-gray-950/10 transition-colors group-hover:bg-gray-950/20" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-gray-950 shadow-xl transition-transform group-hover:scale-105 sm:h-20 sm:w-20">
            <Play className="ml-1 h-6 w-6 fill-current sm:h-7 sm:w-7" />
          </span>
        </button>
      )}
    </div>
  );
}
