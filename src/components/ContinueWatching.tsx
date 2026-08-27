"use client";

import Link from "next/link";
import Image from "next/image";
import { Play, X, Clock } from "lucide-react";
import { POSTER_W342 } from "@/lib/constants";
import { useMyList } from "@/contexts/Providers";

export default function ContinueWatching() {
  const { continueWatching, removeContinueWatching } = useMyList();

  if (!continueWatching.length) return null;

  const formatTimeAgo = (timestamp: number) => {
    const diff = Date.now() - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return `${minutes}m ago`;
  };

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-3 px-4 sm:px-6">
        <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
          <Clock className="w-5 h-5 text-accent" />
          Continue Watching
        </h2>
      </div>

      <div className="flex gap-2 sm:gap-3 overflow-x-auto scrollbar-hide px-4 sm:px-6 pb-2">
        {continueWatching.map((item, i) => {
          const href =
            item.type === "movie"
              ? `/watch/${item.id}`
              : `/watch/${item.id}?s=${item.season}&e=${item.episode}`;

          return (
            <div
              key={`${item.id}-${item.season}-${item.episode}-${i}`}
              className="relative shrink-0 w-[130px] sm:w-[150px] md:w-[175px] group"
            >
              <Link href={href}>
                <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-surface card-hover">
                  {item.posterPath ? (
                    <Image
                      src={`${POSTER_W342}${item.posterPath}`}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="175px"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-surface text-gray-600 text-xs">
                      No Poster
                    </div>
                  )}

                  {/* Play overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-10 h-10 rounded-full bg-accent/90 flex items-center justify-center">
                      <Play className="w-5 h-5 text-white fill-white" />
                    </div>
                  </div>

                  {/* Progress bar */}
                  {item.progress !== undefined && item.progress > 0 && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                      <div
                        className="h-full bg-accent"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  )}
                </div>
              </Link>

              <div className="mt-2 px-0.5">
                <Link href={href}>
                  <h3 className="text-sm font-medium text-gray-200 line-clamp-1 hover:text-white transition-colors">
                    {item.title}
                  </h3>
                </Link>
                <div className="flex items-center justify-between">
                  <p className="text-[11px] text-muted">
                    {item.type === "tv" && item.season && item.episode
                      ? `S${item.season} E${item.episode}`
                      : "Movie"}
                    {" · "}
                    {formatTimeAgo(item.timestamp)}
                  </p>
                </div>
              </div>

              {/* Remove button */}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  removeContinueWatching(
                    item.id,
                    item.season,
                    item.episode
                  );
                }}
                className="absolute top-2 right-2 p-1 rounded-full bg-black/60 opacity-0 group-hover:opacity-100 transition-all hover:bg-red-600"
              >
                <X className="w-3 h-3 text-white" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
