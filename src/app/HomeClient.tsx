"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import HeroBanner from "@/components/HeroBanner";
import MediaRow from "@/components/MediaRow";
import { useAnimeMode } from "@/contexts/Providers";
import {
  getTrendingMovies,
  getTrendingTvShows,
  getTopRatedMovies,
  getTopRatedTvShows,
  getUpcomingMovies,
  getPopularMovies,
  getPopularTvShows,
  getAnimations,
  getNowPlayingMovies,
  getAiringTodayTv,
  getOnTheAirTv,
} from "@/lib/tmdb";
import type { MediaItem } from "@/types";
import LoadingGrid from "@/components/LoadingGrid";
import ContinueWatching from "@/components/ContinueWatching";
import TopTenRow from "@/components/TopTenRow";
import AnniversaryCounter from "@/components/AnniversaryCounter";
import DailyLoveQuote from "@/components/DailyLoveQuote";
import { Shuffle, Sparkles, Dices, MailOpen } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

interface HomeClientProps {
  trendingMovies: MediaItem[];
  trendingTv: MediaItem[];
  topRatedMovies: MediaItem[];
  topRatedTv: MediaItem[];
  upcoming: MediaItem[];
  popularMovies: MediaItem[];
  popularTv: MediaItem[];
  animations: MediaItem[];
  nowPlaying: MediaItem[];
  airingToday: MediaItem[];
  onTheAir: MediaItem[];
}

export default function HomeClient({
  trendingMovies: initTrendingMovies,
  trendingTv: initTrendingTv,
  topRatedMovies: initTopRatedMovies,
  topRatedTv: initTopRatedTv,
  upcoming: initUpcoming,
  popularMovies: initPopularMovies,
  popularTv: initPopularTv,
  animations: initAnimations,
  nowPlaying: initNowPlaying,
  airingToday: initAiringToday,
  onTheAir: initOnTheAir,
}: HomeClientProps) {
  const { animeMode } = useAnimeMode();
  const { theme } = useTheme();
  const [trendingMovies, setTrendingMovies] = useState(initTrendingMovies);
  const [trendingTv, setTrendingTv] = useState(initTrendingTv);
  const [topRatedMovies, setTopRatedMovies] = useState(initTopRatedMovies);
  const [topRatedTv, setTopRatedTv] = useState(initTopRatedTv);
  const [upcoming, setUpcoming] = useState(initUpcoming);
  const [popularMovies, setPopularMovies] = useState(initPopularMovies);
  const [popularTv, setPopularTv] = useState(initPopularTv);
  const [animations, setAnimations] = useState(initAnimations);
  const [nowPlaying, setNowPlaying] = useState(initNowPlaying);
  const [airingToday, setAiringToday] = useState(initAiringToday);
  const [onTheAir, setOnTheAir] = useState(initOnTheAir);
  const [loading, setLoading] = useState(false);
  const [randomPick, setRandomPick] = useState<MediaItem | null>(null);

  // Re-fetch when anime mode changes
  useEffect(() => {
    let cancelled = false;
    async function reload() {
      setLoading(true);
      const [tm, tt, trm, trt, up, pm, pt, an, np, at, ota] =
        await Promise.all([
          getTrendingMovies(animeMode),
          getTrendingTvShows(animeMode),
          getTopRatedMovies(animeMode),
          getTopRatedTvShows(animeMode),
          getUpcomingMovies(animeMode),
          getPopularMovies(animeMode),
          getPopularTvShows(animeMode),
          getAnimations(animeMode),
          getNowPlayingMovies(animeMode),
          getAiringTodayTv(animeMode),
          getOnTheAirTv(animeMode),
        ]);
      if (!cancelled) {
        setTrendingMovies(tm);
        setTrendingTv(tt);
        setTopRatedMovies(trm);
        setTopRatedTv(trt);
        setUpcoming(up);
        setPopularMovies(pm);
        setPopularTv(pt);
        setAnimations(an);
        setNowPlaying(np);
        setAiringToday(at);
        setOnTheAir(ota);
        setLoading(false);
      }
    }
    reload();
    return () => {
      cancelled = true;
    };
  }, [animeMode]);

  // Random pick
  const pickRandom = () => {
    const all = [...trendingMovies, ...trendingTv, ...popularMovies].filter(
      (m) => m.poster_path
    );
    if (all.length) {
      const pick = all[Math.floor(Math.random() * all.length)];
      setRandomPick(pick);
    }
  };

  const goToRandom = () => {
    if (randomPick) {
      const type = randomPick.media_type || (randomPick.title ? "movie" : "tv");
      window.location.href = `/${type === "movie" ? "movies" : "tv"}/${randomPick.id}`;
    }
  };

  return (
    <div>
      {/* Hero */}
      <HeroBanner items={trendingMovies} />

      {/* Content rows */}
      <div className="relative z-10 -mt-16 sm:-mt-24">
        {loading ? (
          <div className="px-4 sm:px-6 space-y-8">
            <div>
              <div className="skeleton h-6 w-40 mb-3" />
              <LoadingGrid count={6} />
            </div>
          </div>
        ) : (
          <>
            {/* Anniversary Counter */}
            <AnniversaryCounter />

            {/* Daily Love Quote */}
            <DailyLoveQuote />

            {/* Continue Watching */}
            <ContinueWatching />

            {/* 🏆 Top 10 Movies Today */}
            <TopTenRow
              title="🏆 Top 10 Movies Today"
              items={topRatedMovies}
              type="movie"
            />

            {/* 🔥 Trending Movies */}
            <MediaRow
              title="🔥 Trending Movies"
              items={trendingMovies}
              href="/movies"
            />

            {/* 🏆 Top 10 TV Shows Today */}
            <TopTenRow
              title="🏆 Top 10 TV Shows Today"
              items={topRatedTv}
              type="tv"
            />

            {/* 📺 Trending TV Shows */}
            <MediaRow
              title="📺 Trending TV Shows"
              items={trendingTv}
              href="/tv"
            />

            {/* 🎬 Now Playing — NEW auto-updating section */}
            <MediaRow
              title="🎬 Now Playing in Theaters"
              items={nowPlaying}
              href="/movies"
            />

            {/* 🆕 Coming Soon — auto-updates as new movies are announced */}
            <MediaRow
              title="🆕 Coming Soon"
              items={upcoming}
              href="/movies"
            />

            {/* 📡 Airing Today — TV shows airing today */}
            <MediaRow
              title="📡 Airing Today"
              items={airingToday}
              href="/tv"
            />

            {/* ⭐ Top Rated Movies */}
            <MediaRow
              title="⭐ Top Rated Movies"
              items={topRatedMovies}
              href="/movies"
            />

            {/* 🏆 Top Rated TV Shows */}
            <MediaRow
              title="🏆 Top Rated TV Shows"
              items={topRatedTv}
              href="/tv"
            />

            {/* 📺 On The Air */}
            <MediaRow
              title="📺 On The Air"
              items={onTheAir}
              href="/tv"
            />

            {/* 🎬 Popular Movies */}
            <MediaRow
              title="🎬 Popular Movies"
              items={popularMovies}
              href="/movies"
            />

            {/* 📺 Popular TV Shows */}
            <MediaRow
              title="📺 Popular TV Shows"
              items={popularTv}
              href="/tv"
            />

            {/* 🎨 Popular Animations */}
            <MediaRow
              title="🎨 Popular Animations"
              items={animations}
              href="/genre/16"
            />

            {/* 💕 Movie Night Pick */}
            <div className="px-4 sm:px-6 mb-10">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg sm:text-xl font-bold text-[var(--foreground)] flex items-center gap-2">
                  <Shuffle className="w-5 h-5 text-accent" />
                  Feeling Lucky? 🎲
                </h2>
              </div>
              <div className="bg-gradient-to-r from-[var(--surface)] to-[var(--surface-hover)] border border-[var(--border)] rounded-xl p-5 flex flex-col sm:flex-row items-center gap-4">
                <p className="text-[var(--muted)] text-sm text-center sm:text-left flex-1">
                  Not sure what to watch? Let us pick something for your movie night! 🍿
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={pickRandom}
                    className="flex items-center gap-2 px-4 py-2 bg-[var(--surface-hover)] hover:bg-[var(--border)] text-[var(--foreground)] rounded-lg text-sm font-medium transition-colors"
                  >
                    <Sparkles className="w-4 h-4" />
                    Pick Random
                  </button>
                  {randomPick && (
                    <button
                      onClick={goToRandom}
                      className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-lg text-sm font-semibold transition-colors"
                    >
                      ▶ Watch{" "}
                      {randomPick.title || randomPick.name}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* 💕 Love Section */}
            <div className="px-4 sm:px-6 mb-10">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-pink-500/8 via-purple-500/8 to-pink-500/8 border border-pink-500/15 p-6 sm:p-8">
                <div className="absolute top-3 right-4 text-4xl opacity-15 select-none">💕</div>
                <div className="absolute bottom-3 left-4 text-2xl opacity-10 select-none">🤍</div>
                <div className="relative z-10 text-center">
                  <p className="text-lg sm:text-xl font-bold text-[var(--foreground)] mb-1">
                    🎬 Movie Night Ideas for Us 💕
                  </p>
                  <p className="text-sm text-[var(--muted)] max-w-md mx-auto">
                    Grab some popcorn, snuggle up, and pick a movie together. Every moment is better when we watch it side by side. 🤍
                  </p>
                  {theme === "pink" && (
                    <div className="flex flex-wrap items-center justify-center gap-3 mt-5">
                      <Link
                        href="/date-night"
                        className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white text-sm font-bold hover:from-pink-600 hover:to-purple-600 transition-all shadow-lg shadow-pink-500/25 hover:scale-105"
                      >
                        <Dices className="w-4 h-4" /> Date Night Roulette
                      </Link>
                      <Link
                        href="/letters"
                        className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--surface)] border border-pink-500/30 text-pink-300 text-sm font-bold hover:bg-pink-500/10 transition-all hover:scale-105"
                      >
                        <MailOpen className="w-4 h-4" /> Love Letter Vault 💌
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
