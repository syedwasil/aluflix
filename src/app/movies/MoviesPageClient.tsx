"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { useAnimeMode } from "@/contexts/Providers";
import { discoverMovies } from "@/lib/tmdb";
import { SORT_OPTIONS } from "@/lib/constants";
import type { SortValue } from "@/lib/constants";
import GenrePicker from "@/components/GenrePicker";
import MediaCard from "@/components/MediaCard";
import LoadingGrid from "@/components/LoadingGrid";

interface Props {
  genres: { id: number; name: string }[];
}

export default function MoviesPageClient({ genres }: Props) {
  const searchParams = useSearchParams();
  const { animeMode } = useAnimeMode();
  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [sort, setSort] = useState<SortValue>("popularity.desc");

  const load = useCallback(
    async (pageNum: number) => {
      setLoading(true);
      const { results, total_pages } = await discoverMovies(sort, animeMode, pageNum);
      setMovies(pageNum === 1 ? results : (prev) => [...prev, ...results]);
      setTotalPages(total_pages);
      setLoading(false);
    },
    [sort, animeMode]
  );

  useEffect(() => {
    setPage(1);
    load(1);
  }, [load]);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8 page-enter">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-[var(--foreground)]">Movies</h1>

      {/* Genre picker */}
      <div className="mb-4">
        <GenrePicker genres={genres} basePath="/movies" />
      </div>

      {/* Sort */}
      <div className="flex items-center gap-2 mb-6">
        <span className="text-sm text-[var(--muted)]">Sort by:</span>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortValue)}
          className="bg-[var(--surface)] text-[var(--foreground)] text-sm rounded-lg px-3 py-1.5 border border-[var(--border)] outline-none focus:border-accent"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-[#1a1a1a]">
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Grid */}
      {loading && page === 1 ? (
        <LoadingGrid />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
            {movies.map((movie, i) => (
              <MediaCard
                key={`${movie.id}-${i}`}
                item={{ ...movie, media_type: "movie" }}
                priority={i < 6}
              />
            ))}
          </div>

          {/* Load more */}
          {page < totalPages && (
            <div className="flex justify-center mt-8">
              <button
                onClick={() => {
                  const next = page + 1;
                  setPage(next);
                  load(next);
                }}
                className="px-6 py-2.5 bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-[var(--foreground)] rounded-lg font-semibold transition-colors border border-[var(--border)]"
              >
                Load More
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
