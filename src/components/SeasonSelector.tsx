"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, Calendar, Clock } from "lucide-react";
import { getTvShowEpisodes } from "@/lib/tmdb";
import { POSTER_W342 } from "@/lib/constants";
import type { Episode, Season } from "@/types";

interface SeasonSelectorProps {
  tvId: number;
  seasons: Season[];
}

export default function SeasonSelector({ tvId, seasons }: SeasonSelectorProps) {
  const [selectedSeason, setSelectedSeason] = useState(1);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      const eps = await getTvShowEpisodes(tvId, selectedSeason);
      if (!cancelled) {
        setEpisodes(eps);
        setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [tvId, selectedSeason]);

  return (
    <div>
      {/* Season tabs */}
      <div className="flex items-center gap-2 mb-4 overflow-x-auto scrollbar-hide pb-2">
        {seasons
          .filter((s) => s.season_number > 0)
          .map((season) => (
            <button
              key={season.id}
              onClick={() => setSelectedSeason(season.season_number)}
              className={`shrink-0 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                selectedSeason === season.season_number
                  ? "bg-accent text-white"
                  : "bg-white/10 text-gray-300 hover:bg-white/20"
              }`}
            >
              Season {season.season_number}
            </button>
          ))}
      </div>

      {/* Episodes */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton h-28 w-full" />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {episodes.map((ep) => (
            <Link
              key={ep.id}
              href={`/watch/${tvId}?s=${ep.season_number}&e=${ep.episode_number}`}
              className="flex gap-3 sm:gap-4 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors group"
            >
              {/* Still image */}
              <div className="relative w-28 sm:w-40 aspect-video rounded-lg overflow-hidden shrink-0 bg-surface">
                {ep.still_path ? (
                  <Image
                    src={`${POSTER_W342}${ep.still_path}`}
                    alt={ep.name}
                    fill
                    className="object-cover"
                    sizes="160px"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Play className="w-8 h-8 text-gray-600" />
                  </div>
                )}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                  <Play className="w-8 h-8 text-white fill-white" />
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-white line-clamp-1">
                  E{ep.episode_number} · {ep.name}
                </h4>
                <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                  {ep.air_date && (
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(ep.air_date).toLocaleDateString()}
                    </span>
                  )}
                  {ep.runtime && (
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {ep.runtime}m
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400 mt-1 line-clamp-2">
                  {ep.overview}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
