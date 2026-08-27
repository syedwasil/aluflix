"use client";

import { useEffect, useCallback, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Clock,
  Star,
  Heart,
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
  mediaItem,
}: Props) {
  const { addContinueWatching } = useMyList();
  const { theme } = useTheme();
  const [theater, setTheater] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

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
        className={`mx-auto transition-all duration-300 ${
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
