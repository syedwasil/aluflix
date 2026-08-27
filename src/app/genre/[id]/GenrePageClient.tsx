"use client";

import { useState, useEffect, useCallback } from "react";
import { useAnimeMode } from "@/contexts/Providers";
import { getMoviesByGenre, getTvShowsByGenre } from "@/lib/tmdb";
import MediaCard from "@/components/MediaCard";
import LoadingGrid from "@/components/LoadingGrid";
import type { MediaItem } from "@/types";

interface Props {
  genreId: number;
  genreName: string;
  movieGenres: { id: number; name: string }[];
  tvGenres: { id: number; name: string }[];
}

type Tab = "all" | "movies" | "tv";

export default function GenrePageClient({
  genreId,
  genreName,
}: Props) {
  const { animeMode } = useAnimeMode();
  const [tab, setTab] = useState<Tab>("all");
  const [movies, setMovies] = useState<MediaItem[]>([]);
  const [shows, setShows] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      const [m, t] = await Promise.all([
        getMoviesByGenre(genreId, animeMode),
        getTvShowsByGenre(genreId, animeMode),
      ]);
      if (!cancelled) {
        setMovies(m);
        setShows(t);
        setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [genreId, animeMode]);

  const filtered = tab === "movies" ? movies : tab === "tv" ? shows : [...movies, ...shows];

  const tabs: { key: Tab; label: string; count: number }[] = [
    { key: "all", label: "All", count: movies.length + shows.length },
    { key: "movies", label: "Movies", count: movies.length },
    { key: "tv", label: "TV Shows", count: shows.length },
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8 page-enter">
      <h1 className="text-2xl sm:text-3xl font-bold mb-2 text-[var(--foreground)]">{genreName}</h1>
      <p className="text-[var(--muted)] text-sm mb-6">
        {movies.length + shows.length} titles found
      </p>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-6">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              tab === t.key
                ? "bg-accent text-white"
                : "bg-[var(--surface)] text-[var(--muted)] hover:bg-[var(--surface-hover)]"
            }`}
          >
            {t.label} ({t.count})
          </button>
        ))}
      </div>

      {/* Grid */}
      {loading ? (
        <LoadingGrid />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
          {filtered.map((item, i) => (
            <MediaCard key={`${item.id}-${i}`} item={item} priority={i < 6} />
          ))}
        </div>
      )}
    </div>
  );
}
