"use client";

import {useEffect, useState} from "react";
import {AnimatePresence, motion} from "framer-motion";
import { heroSlides } from "@/data/slideshows";

const SUBTITLES = [
  "Where every vow becomes eternal",
  "Joy, colour, and mountain air",
  "Love, framed by the Himalayas",
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-svh w-full overflow-hidden">
      <AnimatePresence>
        <motion.div
          key={current}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <img
            src={heroSlides[current].src}
            alt="Real wedding photographed by Stories by Abhinav"
            width={heroSlides[current].width}
            height={heroSlides[current].height}
            fetchPriority={current === 0 ? "high" : undefined}
            loading={current === 0 ? "eager" : "lazy"}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-black/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" />

      <div className="relative z-10 h-full px-6 lg:px-12">
        <div className="relative h-full max-w-page mx-auto flex flex-col items-start justify-end pb-28 lg:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mb-6"
          >
            <span className="text-[var(--color-accent)] text-sm tracking-[0.3em] uppercase font-[family-name:var(--font-body)]">
              Premium Photography & Cinematic Films
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/80 text-sm md:text-base tracking-[0.2em] uppercase font-[family-name:var(--font-body)] mb-3"
          >
            Wedding Photographer in Himachal Pradesh
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-[family-name:var(--font-playfair)] text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white leading-[1.1] mb-4"
          >
            Stories by{" "}
            <span className="text-gradient italic">Abhinav</span>
          </motion.p>

          <AnimatePresence mode="wait">
            <motion.p
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="font-[family-name:var(--font-playfair)] text-xl md:text-2xl xl:text-3xl text-white/70 italic mt-2 mb-8"
            >
              {SUBTITLES[current % SUBTITLES.length]}
            </motion.p>
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="/portfolio/"
              className="rounded-full px-10 py-4 bg-[var(--color-accent)] text-black text-base font-medium hover:bg-[var(--color-accent-light)] transition-all duration-300"
            >
              View Portfolio
            </a>
            <a
              href="/contact/"
              className="rounded-full px-10 py-4 border border-white/30 text-white text-base hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all duration-300"
            >
              Get in Touch
            </a>
          </motion.div>

          <div className="absolute bottom-12 left-0 lg:left-auto lg:right-0 lg:bottom-28 flex gap-1.5 md:gap-3">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-[2px] transition-all duration-500 ${
                  i === current
                    ? "w-8 md:w-12 bg-[var(--color-accent)]"
                    : "w-4 md:w-6 bg-white/30 hover:bg-white/50"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}