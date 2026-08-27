"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search as SearchIcon, X, TrendingUp, Heart } from "lucide-react";
import { useAnimeMode } from "@/contexts/Providers";
import { searchMulti } from "@/lib/tmdb";
import MediaCard from "@/components/MediaCard";
import LoadingGrid from "@/components/LoadingGrid";
import { useTheme } from "@/contexts/ThemeContext";
import type { MediaItem } from "@/types";

interface Props {
  initialQuery: string;
}

const POPULAR_SEARCHES = [
  "Spider-Man",
  "Batman",
  "One Piece",
  "Breaking Bad",
  "Demon Slayer",
  "Avengers",
  "Naruto",
  "The Last of Us",
  "Stranger Things",
  "Toy Story",
];

export default function SearchPageClient({ initialQuery }: Props) {
  const router = useRouter();
  const { animeMode } = useAnimeMode();
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(!!initialQuery);
  const { theme } = useTheme();
  const [trending, setTrending] = useState<MediaItem[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load trending for empty state
  useEffect(() => {
    if (!initialQuery) {
      import("@/lib/tmdb").then(({ getTrendingMovies }) => {
        getTrendingMovies(animeMode, 1).then((items) =>
          setTrending(items.slice(0, 12))
        );
      });
    }
  }, [initialQuery, animeMode]);

  const doSearch = useCallback(
    async (q: string) => {
      if (!q.trim()) {
        setResults([]);
        setSearched(false);
        return;
      }
      setLoading(true);
      setSearched(true);
      const data = await searchMulti(q, animeMode);
      setResults(data.filter((r) => r.media_type !== "person"));
      setLoading(false);
    },
    [animeMode]
  );

  // Debounced live search (300ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      doSearch(query);
      if (query.trim()) {
        router.replace(`/search?q=${encodeURIComponent(query.trim())}`, {
          scroll: false,
        });
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [query, doSearch, router]);

  const handleSuggestion = (term: string) => {
    setQuery(term);
    inputRef.current?.focus();
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8 page-enter">
      {/* Search input - bigger and more prominent */}
      <div className="relative max-w-2xl mx-auto mb-10">
        <div className="relative">
          <SearchIcon className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-[var(--muted)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What do you want to watch? 💕"
            className="w-full bg-[var(--surface)] text-[var(--foreground)] placeholder-[var(--muted)] pl-14 pr-12 py-4 rounded-2xl border border-[var(--border)] outline-none focus:border-accent focus:bg-[var(--surface-hover)] text-lg transition-all"
            autoFocus
          />
          {query && (
            <button
              onClick={() => {
                setQuery("");
                setSearched(false);
                inputRef.current?.focus();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface)] transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Character count / loading indicator */}
        {query && (
          <div className="flex items-center justify-between mt-2 px-2">
            <span className="text-xs text-[var(--muted)]">
              {loading ? "Searching..." : searched ? `${results.length} results` : ""}
            </span>
          </div>
        )}
      </div>

      {/* Results */}
      {loading ? (
        <LoadingGrid />
      ) : searched && results.length === 0 ? (
        <div className="text-center py-20">
          <SearchIcon className="w-14 h-14 text-[var(--border)] mx-auto mb-4" />
          <p className="text-[var(--muted)] text-lg font-medium">
            No results for &ldquo;{query}&rdquo;
          </p>
          <p className="text-[var(--muted)] text-sm mt-1 opacity-60">
            Try different keywords or check spelling
          </p>
          {theme === "pink" && (
            <p className="text-pink-400/40 text-xs mt-3 italic">
              💕 Maybe search for something we can watch together?
            </p>
          )}
        </div>
      ) : !searched ? (
        <div>
          {/* Popular searches */}
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-4 h-4 text-accent" />
              <h2 className="text-sm font-bold text-[var(--muted)] uppercase tracking-wider">
                Popular Searches
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {POPULAR_SEARCHES.map((term) => (
                <button
                  key={term}
                  onClick={() => handleSuggestion(term)}
                  className="px-4 py-2 rounded-full bg-[var(--surface)] text-sm text-[var(--foreground)] hover:bg-[var(--surface-hover)] border border-[var(--border)] transition-all"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>

          {/* Trending now */}
          {trending.length > 0 && (
            <div>
              <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">
                🔥 Trending Now
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
                {trending.map((item, i) => (
                  <MediaCard key={`${item.id}-${i}`} item={item} priority={i < 6} />
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
          {results.map((item, i) => (
            <MediaCard key={`${item.id}-${i}`} item={item} priority={i < 6} />
          ))}
        </div>
      )}
    </div>
  );
}
