"use client";

import Link from "next/link";
import { memo, useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import {
  Star,
  Bookmark,
  BookmarkCheck,
  Heart,
  Clapperboard,
} from "lucide-react";
import { POSTER_W500, TMDB_BASE_URL, TMDB_API_KEY } from "@/lib/constants";
import { useMyList } from "@/contexts/Providers";
import { useTheme } from "@/contexts/ThemeContext";
import type { MediaItem } from "@/types";

// Module-level trailer cache so we never refetch the same trailer
const trailerCache = new Map<string, string | null>();
// Only one hover preview at a time across the whole app
let activePreviewId: string | null = null;
type PreviewStop = () => void;
let activePreviewStop: PreviewStop | null = null;

function claimPreview(id: string, stop: PreviewStop): boolean {
  if (activePreviewId && activePreviewId !== id) {
    // Another card is previewing — tell it to stop, then claim
    activePreviewStop?.();
  }
  activePreviewId = id;
  activePreviewStop = stop;
  return true;
}

function releasePreview(id: string) {
  if (activePreviewId === id) {
    activePreviewId = null;
    activePreviewStop = null;
  }
}

async function fetchTrailerKey(
  id: number,
  mediaType: string
): Promise<string | null> {
  const cacheKey = `${mediaType}-${id}`;
  if (trailerCache.has(cacheKey)) return trailerCache.get(cacheKey)!;
  try {
    const res = await fetch(
      `${TMDB_BASE_URL}/${mediaType}/${id}/videos?api_key=${TMDB_API_KEY}`
    );
    if (!res.ok) {
      trailerCache.set(cacheKey, null);
      return null;
    }
    const data = await res.json();
    const yt = (data.results ?? []).filter(
      (v: { site: string }) => v.site === "YouTube"
    );
    const trailer =
      yt.find((v: { type: string }) => v.type === "Trailer") ??
      yt.find((v: { type: string }) => v.type === "Teaser") ??
      yt[0];
    const key = trailer?.key ?? null;
    trailerCache.set(cacheKey, key);
    return key;
  } catch {
    trailerCache.set(cacheKey, null);
    return null;
  }
}

interface MediaCardProps {
  item: MediaItem;
  priority?: boolean;
}

function MediaCardInner({ item, priority }: MediaCardProps) {
  const { toggleMyList, isInMyList } = useMyList();
  const { theme } = useTheme();
  const title = item.title || item.name || "Untitled";
  const date = item.release_date || item.first_air_date;
  const year = date ? new Date(date).getFullYear() : "";
  const rating = item.vote_average?.toFixed(1) ?? "N/A";
  const inList = isInMyList(item.id);
  const mediaType = item.media_type || (item.title ? "movie" : "tv");
  const href =
    mediaType === "person"
      ? "#"
      : `/${mediaType === "movie" ? "movies" : "tv"}/${item.id}`;

  // --- Trailer hover preview ---
  const [trailerKey, setTrailerKey] = useState<string | null>(null);
  const [previewing, setPreviewing] = useState(false);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const previewId = `${mediaType}-${item.id}`;

  const stopPreview = useCallback(() => {
    if (hoverTimer.current) {
      clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
    setPreviewing(false);
    setTrailerKey(null);
    releasePreview(previewId);
  }, [previewId]);

  // Stable ref so module-level code can call the latest stop function
  const stopRef = useRef(stopPreview);
  stopRef.current = stopPreview;

  const startPreview = useCallback(() => {
    if (typeof window === "undefined") return;
    // Skip on touch devices and for reduced-motion users
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (hoverTimer.current) return;

    hoverTimer.current = setTimeout(async () => {
      hoverTimer.current = null;
      claimPreview(previewId, () => stopRef.current());
      setPreviewing(true);
      const key = await fetchTrailerKey(item.id, mediaType);
      // User may have left (or another card claimed) while we fetched
      if (activePreviewId !== previewId) return;
      if (key) {
        setTrailerKey(key);
      } else {
        setPreviewing(false);
        releasePreview(previewId);
      }
    }, 700); // delay so quick mouse passes don't trigger fetches
  }, [previewId, mediaType, item.id]);

  useEffect(() => () => stopPreview(), [stopPreview]);

  if (mediaType === "person") return null;

  return (
    <div
      className="group relative shrink-0 w-[130px] sm:w-[150px] md:w-[175px] lg:w-[190px]"
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
    >
      <Link href={href} prefetch={false}>
        <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-surface card-hover gpu-accel">
          {item.poster_path ? (
            <Image
              src={`${POSTER_W500}${item.poster_path}`}
              alt={title}
              fill
              sizes="(max-width: 640px) 130px, (max-width: 768px) 150px, (max-width: 1024px) 175px, 190px"
              className="object-cover"
              priority={priority}
              loading={priority ? "eager" : "lazy"}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-surface text-gray-600 text-xs text-center px-2">
              No Poster
            </div>
          )}

          {/* Trailer hover preview — pointer-events-none so the link still works */}
          {previewing && trailerKey && (
            <div className="absolute inset-0 z-10 bg-black pointer-events-none">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${trailerKey}?autoplay=1&mute=1&controls=0&loop=1&playlist=${trailerKey}&playsinline=1&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1`}
                className="w-full h-full"
                allow="autoplay; encrypted-media"
                tabIndex={-1}
                title={`Preview — ${title}`}
              />
              <div className="absolute bottom-1.5 left-1.5 flex items-center gap-1 bg-black/70 backdrop-blur-sm rounded px-1.5 py-0.5">
                <Clapperboard className="w-3 h-3 text-accent" />
                <span className="text-[9px] font-bold text-white uppercase tracking-wider">
                  Preview
                </span>
              </div>
            </div>
          )}

          {/* Hover overlay — hidden while a trailer preview plays */}
          {!previewing && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 pointer-events-none">
              <p className="text-xs text-gray-300 line-clamp-3">
                {item.overview}
              </p>
            </div>
          )}

          {/* Rating badge */}
          <div className="absolute top-2 left-2 flex items-center gap-1 bg-black/70 backdrop-blur-sm rounded px-1.5 py-0.5">
            <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
            <span className="text-[11px] font-semibold text-white">{rating}</span>
          </div>

          {/* Love heart on hover - pink theme */}
          {theme === "pink" && (
            <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
              <Heart className="w-5 h-5 text-pink-400 fill-pink-400 drop-shadow-lg" />
            </div>
          )}
        </div>
      </Link>

      <div className="mt-2 px-0.5">
        <Link href={href} prefetch={false}>
          <h3 className="text-sm font-medium text-gray-200 line-clamp-1 hover:text-white transition-colors">
            {title}
          </h3>
        </Link>
        {year && <p className="text-xs text-muted mt-0.5">{year}</p>}
      </div>

      <button
        onClick={(e) => {
          e.preventDefault();
          toggleMyList(item);
        }}
        className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all hover:bg-accent"
        title={inList ? "Remove from My List" : "Add to My List"}
      >
        {inList ? (
          <BookmarkCheck className="w-3.5 h-3.5 text-accent" />
        ) : (
          <Bookmark className="w-3.5 h-3.5 text-white" />
        )}
      </button>
    </div>
  );
}

const MediaCard = memo(MediaCardInner);
export default MediaCard;
