"use client";

import { useEffect, useCallback, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Clock,
  Star,
  Heart,
  SkipForward,
  X,
} from "lucide-react";
import VideoPlayer from "@/components/VideoPlayer";
import QuickActions from "@/components/QuickActions";
import { POSTER_W342 } from "@/lib/constants";
import AddToListButton from "@/components/AddToListButton";
import ShareButton from "@/components/ShareButton";
import { useMyList } from "@/contexts/Providers";
import { useTheme } from "@/contexts/ThemeContext";
import type { MediaItem } from "@/types";

interface Props {
  tmdbId: number;
  title: string;
  posterPath: string | null;
  isTvShow: boolean;
  season?: number;
  episode?: number;
  overview?: string;
  rating?: number;
  year?: string;
  runtime?: number;
  episodeRuntime?: number;
  mediaItem?: MediaItem;
}

export default function WatchClient({
  tmdbId,
  title,
  posterPath,
  isTvShow,
  season,
  episode,
  overview,
  rating,
  year,
  runtime,
  episodeRuntime = 0,
  mediaItem,
}: Props) {
  const { addContinueWatching } = useMyList();
  const { theme } = useTheme();
  const router = useRouter();
  const [theater, setTheater] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [nextCountdown, setNextCountdown] = useState<number | null>(null);
  const countdownActive = useRef(false);

  // Auto-next episode: 10-second countdown near the end of the episode
  const hasNextEpisode = isTvShow && !!season && !!episode;
  useEffect(() => {
    if (!hasNextEpisode || !episodeRuntime) return;
    // Start the countdown 10s before the estimated end of the episode
    const startDelay = Math.max(0, episodeRuntime * 60 - 10) * 1000;
    const startTimer = setTimeout(() => {
      if (countdownActive.current) return;
      countdownActive.current = true;
      setNextCountdown(10);
    }, startDelay);
    return () => {
      clearTimeout(startTimer);
      countdownActive.current = false;
      setNextCountdown(null);
    };
  }, [hasNextEpisode, episodeRuntime, season, episode]);

  // Tick the countdown down
  useEffect(() => {
    if (nextCountdown === null) return;
    if (nextCountdown <= 0) {
      // Time's up — jump to next episode
      router.push(`/watch/${tmdbId}?s=${season}&e=${(episode ?? 1) + 1}`);
      return;
    }
    const t = setTimeout(() => setNextCountdown((c) => (c ?? 0) - 1), 1000);
    return () => clearTimeout(t);
  }, [nextCountdown, router, tmdbId, season, episode]);

  const goBack = useCallback(() => {
    window.history.back();
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      document.documentElement.requestFullscreen();
    }
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      )
        return;

      switch (e.key) {
        case "Escape":
          if (theater) {
            setTheater(false);
          } else {
            goBack();
          }
          break;
        case "f":
        case "F":
          if (!e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            toggleFullscreen();
          }
          break;
        case "t":
        case "T":
          if (!e.ctrlKey && !e.metaKey) {
            setTheater((t) => !t);
          }
          break;
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goBack, toggleFullscreen, theater]);

  // Auto-save to Continue Watching
  useEffect(() => {
    addContinueWatching({
      id: tmdbId,
      title,
      posterPath,
      type: isTvShow ? "tv" : "movie",
      season,
      episode,
    });
  }, [
    tmdbId,
    title,
    posterPath,
    isTvShow,
    season,
    episode,
    addContinueWatching,
  ]);

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Player */}
      <div
        className={`relative mx-auto transition-all duration-300 ${
          theater
            ? "fixed inset-0 z-50 bg-black"
            : "max-w-[1400px]"
        }`}
      >
        <VideoPlayer
          tmdbId={tmdbId}
          isTvShow={isTvShow}
          season={season}
          episode={episode}
        />

        {/* Auto-next episode countdown */}
        {nextCountdown !== null && (
          <div className="absolute bottom-4 right-4 z-30 animate-fade-in-up">
            <div className="glass rounded-2xl p-4 border border-[var(--border)] shadow-2xl shadow-black/50 min-w-[240px]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-bold text-accent uppercase tracking-wider">
                  Up Next
                </span>
                <button
                  onClick={() => {
                    setNextCountdown(null);
                    countdownActive.current = true; // don't restart
                  }}
                  className="p-1 rounded-full text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors"
                  title="Cancel"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-sm text-[var(--foreground)] font-medium mb-3">
                Season {season} · Episode {(episode ?? 1) + 1}
              </p>
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 shrink-0">
                  <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
                    <circle
                      cx="18"
                      cy="18"
                      r="15"
                      fill="none"
                      stroke="var(--border)"
                      strokeWidth="4"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="15"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="4"
                      strokeDasharray="94.2"
                      strokeDashoffset={94.2 * (1 - nextCountdown / 10)}
                      strokeLinecap="round"
                      style={{ transition: "stroke-dashoffset 1s linear" }}
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-black text-[var(--foreground)] tabular-nums">
                    {nextCountdown}
                  </span>
                </div>
                <button
                  onClick={() =>
                    router.push(
                      `/watch/${tmdbId}?s=${season}&e=${(episode ?? 1) + 1}`
                    )
                  }
                  className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-accent text-white text-sm font-bold hover:bg-accent-hover transition-colors"
                >
                  <SkipForward className="w-4 h-4" /> Play Next
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Info section */}
      {!theater && (
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 sm:py-6">
          {/* Title bar */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-start gap-3 min-w-0">
              <Link
                href={`/${isTvShow ? "tv" : "movies"}/${tmdbId}`}
                className="text-gray-400 hover:text-white transition-colors shrink-0 mt-1"
              >
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl font-bold text-[var(--foreground)]">
                  {title}
                  {theme === "pink" && <span className="ml-2 text-pink-400/60">♥</span>}
                </h1>
                {isTvShow && season && episode && (
                  <p className="text-sm text-accent font-medium mt-0.5">
                    Season {season} · Episode {episode}
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-[var(--muted)]">
                  {year && (
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {year}
                    </span>
                  )}
                  {runtime && runtime > 0 && (
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {runtime}m
                    </span>
                  )}
                  {rating !== undefined && rating > 0 && (
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                      {rating.toFixed(1)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Episode nav */}
            {isTvShow && season && episode && (
              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href={`/watch/${tmdbId}?s=${season}&e=${Math.max(1, episode - 1)}`}
                  className={`p-2 rounded-lg transition-colors ${
                    episode <= 1
                      ? "text-gray-700 pointer-events-none"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  <ChevronLeft className="w-5 h-5" />
                </Link>
                <span className="text-sm text-gray-400 min-w-[50px] text-center font-medium">
                  E{episode}
                </span>
                <Link
                  href={`/watch/${tmdbId}?s=${season}&e=${episode + 1}`}
                  className="p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </Link>
              </div>
            )}
          </div>

          {/* Overview + poster */}
          {overview && (
            <div className="flex gap-4 mt-4">
              {posterPath && (
                <div className="hidden sm:block shrink-0 w-16 relative rounded-lg overflow-hidden">
                  <Image
                    src={`${POSTER_W342}${posterPath}`}
                    alt={title}
                    width={64}
                    height={96}
                    className="object-cover w-full h-auto rounded-lg"
                  />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-400 line-clamp-3 leading-relaxed">
                  {overview}
                </p>
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex items-center gap-3 mt-4 flex-wrap">
            {mediaItem && <AddToListButton item={mediaItem} size="sm" />}
            <ShareButton title={title} type="sm" />
            <Link
              href={`/${isTvShow ? "tv" : "movies"}/${tmdbId}`}
              className="text-xs text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              View full details →
            </Link>
          </div>

          {/* Quick Actions */}
          <div className="mt-5">
            <QuickActions
              title={title}
              onTheater={() => setTheater(true)}
              onShare={() => {
                navigator.clipboard.writeText(window.location.href);
              }}
            />
          </div>

          {/* Keyboard shortcuts hint */}
          <div className="mt-4 p-3 rounded-lg bg-[var(--surface)] border border-[var(--border)]">
            <div className="flex items-center gap-4 text-[11px] text-[var(--muted)]">
              <span>
                <kbd className="px-1.5 py-0.5 rounded bg-[var(--surface-hover)] text-[var(--muted)] font-mono">
                  Esc
                </kbd>{" "}
                Back
              </span>
              <span>
                <kbd className="px-1.5 py-0.5 rounded bg-[var(--surface-hover)] text-[var(--muted)] font-mono">
                  F
                </kbd>{" "}
                Fullscreen
              </span>
              <span>
                <kbd className="px-1.5 py-0.5 rounded bg-[var(--surface-hover)] text-[var(--muted)] font-mono">
                  T
                </kbd>{" "}
                Theater
              </span>
              {theme === "pink" && (
                <span className="flex items-center gap-1 ml-auto">
                  <Heart className="w-3 h-3 text-pink-400 fill-pink-400 animate-pulse" />
                  <span className="text-pink-300/60 italic">Enjoy together 🤍</span>
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
