"use client";

import { useState, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "@/contexts/ThemeContext";
import { TMDB_BASE_URL, TMDB_API_KEY, POSTER_W500 } from "@/lib/constants";
import type { MediaItem } from "@/types";
import { Heart, Play, RotateCw, Sparkles, Moon } from "lucide-react";

const MOODS = [
  { label: "Romance", emoji: "💗", genre: 10749, color: "#ec4899" },
  { label: "Comedy", emoji: "😂", genre: 35, color: "#f59e0b" },
  { label: "Thriller", emoji: "😬", genre: 53, color: "#8b5cf6" },
  { label: "Horror", emoji: "👻", genre: 27, color: "#ef4444" },
  { label: "Animation", emoji: "アニメ", genre: 16, color: "#06b6d4" },
  { label: "Adventure", emoji: "🗺️", genre: 12, color: "#22c55e" },
  { label: "Sci-Fi", emoji: "🚀", genre: 878, color: "#3b82f6" },
  { label: "Cozy", emoji: "🧸", genre: 10751, color: "#f472b6" },
];

const SPIN_MS = 4200;

export default function DateNightClient() {
  const { theme, toggleTheme } = useTheme();
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const [results, setResults] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const spin = useCallback(() => {
    if (spinning) return;
    setSpinning(true);
    setResults([]);
    setPicked(null);

    // Random winning segment (8 segments of 45deg each)
    const seg = Math.floor(Math.random() * MOODS.length);
    const segAngle = 360 / MOODS.length;
    // Land the middle of the segment under the top pointer, plus full turns
    const target =
      rotation +
      360 * 5 +
      ((360 - (seg * segAngle + segAngle / 2)) % 360) -
      (rotation % 360);
    setRotation(target);

    timerRef.current = setTimeout(async () => {
      setSpinning(false);
      setPicked(seg);
      setLoading(true);
      try {
        const genre = MOODS[seg].genre;
        const url = `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&with_genres=${genre}&sort_by=popularity.desc&vote_count.gte=150`;
        const res = await fetch(url);
        const data = await res.json();
        const pool: MediaItem[] = (data.results ?? []).filter(
          (m: MediaItem) => m.poster_path
        );
        // Pick 3 random movies from the pool
        const shuffled = [...pool].sort(() => Math.random() - 0.5);
        setResults(shuffled.slice(0, 3));
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, SPIN_MS + 100);
  }, [spinning, rotation]);

  if (theme !== "pink") {
    return (
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-20 text-center">
        <div className="glass rounded-2xl p-10 max-w-md mx-auto border border-pink-500/15">
          <Moon className="w-10 h-10 text-pink-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Date Night is Pink-only 🌸</h1>
          <p className="text-sm text-[var(--muted)] mb-6">
            This little feature lives in the pink theme. Switch to open the
            roulette!
          </p>
          <button
            onClick={toggleTheme}
            className="px-6 py-2.5 rounded-full bg-pink-500 text-white font-semibold hover:bg-pink-600 transition-colors"
          >
            🌸 Switch to Pink Theme
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-black mb-2">
          Date Night Roulette <span className="text-pink-400">💕</span>
        </h1>
        <p className="text-sm text-pink-300/60 max-w-md mx-auto">
          Can&apos;t decide what to watch? Spin the wheel and let fate pick your
          movie night 🤍
        </p>
      </div>

      {/* Wheel */}
      <div className="flex flex-col items-center mb-10">
        {/* Pointer */}
        <div className="relative z-10 -mb-4">
          <div className="w-0 h-0 border-l-[12px] border-r-[12px] border-t-[20px] border-l-transparent border-r-transparent border-t-pink-400 drop-shadow-lg" />
        </div>

        <div
          className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full shadow-2xl shadow-pink-500/20 border-4 border-pink-500/40"
          style={{
            background: `conic-gradient(${MOODS.map(
              (m, i) =>
                `${m.color} ${i * 45}deg ${(i + 1) * 45}deg`
            ).join(", ")})`,
            transform: `rotate(${rotation}deg)`,
            transition: spinning
              ? `transform ${SPIN_MS}ms cubic-bezier(0.15, 0.6, 0.15, 1)`
              : "none",
          }}
        >
          {/* Segment labels */}
          {MOODS.map((m, i) => {
            const angle = i * 45 + 22.5;
            return (
              <div
                key={m.label}
                className="absolute top-1/2 left-1/2 origin-center"
                style={{
                  transform: `rotate(${angle}deg) translate(-50%, -118px)`,
                }}
              >
                <span className="text-lg -rotate-90 inline-block select-none">
                  {m.emoji}
                </span>
              </div>
            );
          })}

          {/* Center hub */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-16 h-16 rounded-full bg-[#0d0a12] border-2 border-pink-400/50 flex items-center justify-center shadow-lg">
              <Heart className="w-7 h-7 text-pink-400 fill-pink-400" />
            </div>
          </div>
        </div>

        {/* Spin button */}
        <button
          onClick={spin}
          disabled={spinning}
          className={`mt-8 flex items-center gap-2 px-8 py-3 rounded-full font-bold text-white transition-all shadow-lg ${
            spinning
              ? "bg-pink-500/50 cursor-wait shadow-pink-500/10"
              : "bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 shadow-pink-500/30 hover:scale-105"
          }`}
        >
          <RotateCw
            className={`w-5 h-5 ${spinning ? "animate-spin" : ""}`}
          />
          {spinning ? "Spinning..." : "SPIN 🎡"}
        </button>
      </div>

      {/* Results */}
      {picked !== null && (
        <div className="animate-fade-in-up">
          <div className="text-center mb-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-sm font-semibold text-pink-300">
              {MOODS[picked].emoji} Tonight&apos;s mood: {MOODS[picked].label}
            </span>
          </div>

          {loading && (
            <div className="flex justify-center gap-4">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-40 aspect-[2/3] rounded-xl skeleton"
                />
              ))}
            </div>
          )}

          {!loading && results.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
              {results.map((m) => (
                <Link
                  key={m.id}
                  href={`/movies/${m.id}`}
                  className="group relative rounded-xl overflow-hidden bg-[var(--surface)] border border-pink-500/15 hover:border-pink-500/40 hover:scale-[1.03] transition-all shadow-lg"
                >
                  <div className="relative aspect-[2/3]">
                    <Image
                      src={`${POSTER_W500}${m.poster_path}`}
                      alt={m.title || ""}
                      fill
                      className="object-cover"
                      sizes="200px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-pink-500 text-white text-xs font-bold shadow-lg">
                        <Play className="w-3.5 h-3.5 fill-white" /> Watch
                      </span>
                    </div>
                  </div>
                  <div className="p-3">
                    <h3 className="text-sm font-semibold text-[var(--foreground)] line-clamp-1">
                      {m.title}
                    </h3>
                    <p className="text-xs text-pink-400/60 mt-0.5">
                      ⭐ {m.vote_average?.toFixed(1)} ·{" "}
                      {m.release_date?.slice(0, 4)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {!loading && results.length === 0 && (
            <p className="text-center text-sm text-pink-300/50">
              No picks found — spin again! 🤍
            </p>
          )}

          <div className="text-center mt-6">
            <button
              onClick={spin}
              disabled={spinning}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--surface)] border border-pink-500/25 text-sm font-semibold text-pink-300 hover:bg-pink-500/10 transition-colors"
            >
              <Sparkles className="w-4 h-4" /> Spin again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
