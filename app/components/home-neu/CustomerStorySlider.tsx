"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronLeft, ChevronRight, MoveRight } from "lucide-react";
import type { HomeNeuCustomerStory } from "@/app/site/content/home-neu/types";
import StoryVideo from "./StoryVideo";

/**
 * Kundenvideos „Meet the Studio“ als Slider: eine Folge pro Ansicht (Video links, Text rechts),
 * Pfeile und Punkte zum Wechseln. Die erste Folge im Array wird zuerst gezeigt.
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
  const count = stories.length;
  const story = stories[index];
  const go = (dir: number) => setIndex((i) => (i + dir + count) % count);

  return (
    <div>
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
        {/* key: beim Wechsel startet die nächste Folge wieder mit Vorschaubild */}
        <StoryVideo
          key={story.video.src}
          src={story.video.src}
          poster={story.video.poster}
          posterAlt={story.video.posterAlt}
          playLabel={story.video.playLabel}
        />
        <div key={`text-${index}`}>
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-indigo-600">{story.kicker}</p>
          <h2 className="mt-4 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-gray-950 sm:text-4xl">{story.title}</h2>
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
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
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
          </div>
        </div>
      </div>

      {count > 1 && (
        <div className="mt-10 flex items-center gap-4">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={prevLabel}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-gray-950 ring-1 ring-gray-200 transition hover:ring-gray-400"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={nextLabel}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-gray-950 ring-1 ring-gray-200 transition hover:ring-gray-400"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div className="ml-2 flex items-center gap-2" role="tablist">
            {stories.map((s, i) => (
              <button
                key={s.video.src}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={s.kicker}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${i === index ? "w-8 bg-indigo-600" : "w-2 bg-gray-300 hover:bg-gray-400"}`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
