"use client";

import { useEffect, useState } from "react";
import type { Slide } from "@/data/slideshows";

const SLIDE_MS = 4500;

const ARROWS = [
  { label: "Previous photo", step: -1, path: "M15 19l-7-7 7-7" },
  { label: "Next photo", step: 1, path: "M9 5l7 7-7 7" },
];

// Crossfading photos. Hovering pauses the rotation.
export default function PhotoSlideshow({ slides }: { slides: Slide[] }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (
      paused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = setTimeout(
      () => setCurrent((current + 1) % slides.length),
      SLIDE_MS
    );
    return () => clearTimeout(timer);
  }, [current, paused, slides.length]);

  const showOffset = (step: number) =>
    setCurrent((current + step + slides.length) % slides.length);

  return (
    <div
      className="absolute inset-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={`Wedding moment ${i + 1} of ${slides.length}, photographed by Stories by Abhinav`}
          width={slide.width}
          height={slide.height}
          loading="lazy"
          aria-hidden={i !== current}
          className={`absolute inset-0 w-full h-full object-cover object-[50%_20%] transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <div className="absolute bottom-4 left-4 lg:left-10 h-11 flex items-center">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            onClick={() => setCurrent(i)}
            aria-label={`Show photo ${i + 1} of ${slides.length}`}
            aria-current={i === current}
            className="px-1 py-3 cursor-pointer"
          >
            <span
              className={`block h-[3px] rounded-full transition-all duration-300 ${
                i === current ? "w-9 bg-[var(--color-accent)]" : "w-5 bg-white/60"
              }`}
            />
          </button>
        ))}
      </div>

      <div className="absolute bottom-4 right-4 lg:right-6 flex gap-2">
        {ARROWS.map(({ label, step, path }) => (
          <button
            key={label}
            onClick={() => showOffset(step)}
            aria-label={label}
            className="w-11 h-11 flex items-center justify-center rounded-full border border-white/20 bg-black/40 backdrop-blur-md text-white cursor-pointer hover:bg-[var(--color-accent)] hover:text-black transition-colors duration-200"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d={path}
              />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}
