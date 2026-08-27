"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { Play, Info, ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { BACKDROP_ORIGINAL } from "@/lib/constants";
import { useTheme } from "@/contexts/ThemeContext";
import type { MediaItem } from "@/types";

interface HeroBannerProps {
  items: MediaItem[];
}

const LOVE_QUOTES = [
  "Every love story is beautiful, but ours is my favorite 🤍",
  "You're my favorite notification 💕",
  "Home is wherever you are 🏠💕",
  "You make my heart smile 🥰",
  "Together is my favorite place to be 💗",
];

export default function HeroBanner({ items }: HeroBannerProps) {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const { theme } = useTheme();
  const [quote] = useState(() => LOVE_QUOTES[Math.floor(Math.random() * LOVE_QUOTES.length)]);

  const featured = items.filter((item) => item.backdrop_path).slice(0, 5);
  if (!featured.length) return null;

  const goTo = useCallback(
    (index: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setCurrent(index);
      setTimeout(() => setIsTransitioning(false), 600);
    },
    [isTransitioning]
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % featured.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [featured.length]);

  const item = featured[current];
  const title = item.title || item.name || "Untitled";
  const overview = item.overview || "";
  const rating = item.vote_average?.toFixed(1) ?? "";
  const mediaType = item.media_type || (item.title ? "movie" : "tv");
  const href = `/${mediaType === "movie" ? "movies" : "tv"}/${item.id}`;

  return (
    <div className="relative w-full h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh] overflow-hidden">
      {/* Backdrop images */}
      {featured.map((f, i) => (
        <div
          key={f.id}
          className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={`${BACKDROP_ORIGINAL}${f.backdrop_path}`}
            alt={f.title || f.name || ""}
            fill
            className="object-cover gpu-accel"
            priority={i === 0}
            sizes="100vw"
          />
        </div>
      ))}

      {/* Vignette overlay for depth */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Gradients */}
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 hero-gradient-bottom" />

      {/* Love quote watermark - only in pink theme */}
      {theme === "pink" && (
        <div className="absolute top-6 right-6 z-10 hidden sm:block">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 backdrop-blur-sm">
            <Heart className="w-3 h-3 text-pink-400 fill-pink-400 animate-pulse" />
            <span className="text-[11px] text-pink-300/80 italic">{quote}</span>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="absolute inset-0 flex items-end">
        <div className="max-w-[1400px] mx-auto w-full px-4 sm:px-6 pb-16 sm:pb-24">
          <div className="max-w-2xl animate-fade-in-up" key={current}>
            {/* Rating pill */}
            {rating && (
              <div className="inline-flex items-center gap-1.5 bg-accent/20 border border-accent/30 rounded-full px-3 py-1 mb-4">
                <span className="text-accent text-xs font-bold">★ {rating}</span>
                {theme === "pink" && <span className="text-pink-300/60 text-[10px]">♥</span>}
              </div>
            )}

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-3 leading-[1.1] tracking-tight drop-shadow-lg">
              {title}
              {theme === "pink" && <span className="ml-2 text-pink-400/60 text-2xl">♥</span>}
            </h1>

            <p className="text-sm sm:text-base text-gray-300/90 line-clamp-3 mb-6 leading-relaxed drop-shadow-md">
              {overview}
            </p>
            <div className="flex items-center gap-3">
              <Link
                href={`/watch/${item.id}`}
                className="flex items-center gap-2.5 bg-white text-black px-6 sm:px-8 py-3 rounded-lg font-bold hover:bg-gray-200 transition-all text-sm sm:text-base hover:scale-105 active:scale-95 gpu-accel"
              >
                <Play className="w-5 h-5 fill-black" />
                Watch Now
              </Link>
              <Link
                href={href}
                className="flex items-center gap-2 glass-light px-6 sm:px-8 py-3 rounded-lg font-semibold text-white hover:bg-white/15 transition-all text-sm sm:text-base hover:scale-105 active:scale-95 gpu-accel"
              >
                <Info className="w-5 h-5" />
                More Info
              </Link>
              {theme === "pink" && (
                <button className="flex items-center gap-1.5 px-4 py-3 rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-300 hover:bg-pink-500/20 transition-all text-sm gpu-accel">
                  <Heart className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={() => goTo((current - 1 + featured.length) % featured.length)}
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full glass hover:bg-white/15 transition-all text-white z-10 hover:scale-110"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>
      <button
        onClick={() => goTo((current + 1) % featured.length)}
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full glass hover:bg-white/15 transition-all text-white z-10 hover:scale-110"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
        {featured.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-1.5 rounded-full transition-all duration-400 ${
              i === current
                ? "w-8 bg-accent shadow-lg shadow-accent/40"
                : theme === "pink"
                  ? "w-1.5 bg-pink-300/30 hover:bg-pink-300/50"
                  : "w-1.5 bg-white/30 hover:bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
