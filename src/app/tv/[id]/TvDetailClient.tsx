"use client";

import Image from "next/image";
import Link from "next/link";
import { Play, Star, Calendar, X, Heart, Sparkles, Bell, BellRing } from "lucide-react";
import { POSTER_W500, BACKDROP_ORIGINAL } from "@/lib/constants";
import AddToListButton from "@/components/AddToListButton";
import ShareButton from "@/components/ShareButton";
import SeasonSelector from "@/components/SeasonSelector";
import MediaRow from "@/components/MediaRow";
import { useTheme } from "@/contexts/ThemeContext";
import {
  isFollowing,
  toggleFollowedShow,
} from "@/lib/storage";
import type { TvDetail, CastMember, MediaItem } from "@/types";
import { useState, useEffect } from "react";

interface Props {
  show: TvDetail;
  cast: CastMember[];
  similar: MediaItem[];
  recommendations: MediaItem[];
  trailerKey: string | null;
}

export default function TvDetailClient({ show, cast, similar, recommendations, trailerKey }: Props) {
  const [showTrailer, setShowTrailer] = useState(false);
  const [showLove, setShowLove] = useState(false);
  const [following, setFollowing] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    setFollowing(isFollowing(show.id));
  }, [show.id]);

  const handleFollow = () => {
    toggleFollowedShow({
      id: show.id,
      name: show.name,
      posterPath: show.poster_path,
    });
    setFollowing((f) => !f);
  };

  const year = show.first_air_date
    ? new Date(show.first_air_date).getFullYear()
    : "";

  const mediaItem: MediaItem = {
    id: show.id,
    name: show.name,
    overview: show.overview,
    poster_path: show.poster_path,
    backdrop_path: show.backdrop_path,
    first_air_date: show.first_air_date,
    vote_average: show.vote_average,
    vote_count: show.vote_count,
    genre_ids: show.genres.map((g) => g.id),
    media_type: "tv",
    popularity: 0,
  };

  return (
    <div>
      {/* Backdrop */}
      <div className="relative h-[40vh] sm:h-[50vh] md:h-[60vh]">
        {show.backdrop_path && (
          <Image
            src={`${BACKDROP_ORIGINAL}${show.backdrop_path}`}
            alt={show.name}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent" />
        <div className="absolute inset-0 hero-gradient" />
      </div>

      {/* Content */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 -mt-32 relative z-10">
        <div className="flex flex-col sm:flex-row gap-6 sm:gap-8">
          {/* Poster */}
          <div className="shrink-0 w-48 sm:w-56 md:w-64 mx-auto sm:mx-0">
            <div className="relative aspect-[2/3] rounded-xl overflow-hidden shadow-2xl">
              {show.poster_path ? (
                <Image
                  src={`${POSTER_W500}${show.poster_path}`}
                  alt={show.name}
                  fill
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="w-full h-full bg-surface flex items-center justify-center text-gray-600">
                  No Poster
                </div>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0 pt-4 sm:pt-12">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">
              {show.name}
              {theme === "pink" && <span className="ml-2 text-pink-400/60">♥</span>}
            </h1>
            {show.tagline && (
              <p className="text-accent italic text-sm mb-3">
                &ldquo;{show.tagline}&rdquo;
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400 mb-4">
              {year && (
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" /> {year}
                </span>
              )}
              <span>
                {show.number_of_seasons} Season
                {show.number_of_seasons !== 1 ? "s" : ""}
              </span>
              <span className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                {show.vote_average.toFixed(1)} (
                {show.vote_count.toLocaleString()} votes)
              </span>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 mb-4">
              {show.genres.map((g) => (
                <Link
                  key={g.id}
                  href={`/genre/${g.id}`}
                  className="px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-gray-300 hover:bg-white/20 transition-colors"
                >
                  {g.name}
                </Link>
              ))}
            </div>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
              {show.overview}
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`/watch/${show.id}?s=1&e=1`}
                className="flex items-center gap-2 bg-white text-black px-6 py-2.5 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
              >
                <Play className="w-5 h-5 fill-black" />
                Watch S1 E1
              </Link>
              {trailerKey && (
                <button
                  onClick={() => setShowTrailer(true)}
                  className="flex items-center gap-2 bg-white/10 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-white/20 transition-colors"
                >
                  <Play className="w-5 h-5" />
                  Trailer
                </button>
              )}
              <AddToListButton item={mediaItem} />
              <ShareButton title={show.name} />
              <button
                onClick={handleFollow}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg font-semibold transition-all ${
                  following
                    ? "bg-accent/20 text-accent border border-accent/30"
                    : "bg-white/10 text-white hover:bg-white/20 border border-white/10"
                }`}
                title={
                  following
                    ? "Stop episode alerts"
                    : "Get notified when new episodes drop"
                }
              >
                {following ? (
                  <BellRing className="w-4 h-4 animate-pulse" />
                ) : (
                  <Bell className="w-4 h-4" />
                )}
                {following ? "Following" : "Follow"}
              </button>
              {theme === "pink" && (
                <button
                  onClick={() => setShowLove(!showLove)}
                  className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg font-semibold transition-all ${
                    showLove
                      ? "bg-pink-500/20 text-pink-300 border border-pink-500/30"
                      : "bg-white/10 text-white hover:bg-pink-500/10 hover:text-pink-300 border border-white/10"
                  }`}
                >
                  <Heart className={`w-4 h-4 ${showLove ? "fill-pink-400 text-pink-400" : ""}`} />
                  {showLove ? "Loved ♥" : "Love"}
                </button>
              )}
            </div>

            {/* Love burst */}
            {showLove && theme === "pink" && (
              <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-pink-500/10 to-purple-500/10 border border-pink-500/15 animate-fade-in-up">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-pink-400" />
                  <p className="text-sm text-pink-300">
                    You loved <span className="font-bold">{show.name}</span>! Added to your favorites 💕
                  </p>
                </div>
                <p className="text-[11px] text-pink-400/50 mt-1 italic">
                  "Binge-watching is better together 🤍"
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Seasons & Episodes */}
        {show.seasons && show.seasons.length > 0 && (
          <div className="mt-12">
            <h2 className="text-xl font-bold mb-4">Episodes</h2>
            <SeasonSelector tvId={show.id} seasons={show.seasons} />
          </div>
        )}

        {/* Cast */}
        {cast.length > 0 && (
          <div className="mt-12">
            <h2 className="text-xl font-bold mb-4">Cast</h2>
            <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
              {cast.map((person) => (
                <div key={person.id} className="shrink-0 w-24 text-center">
                  <div className="relative w-20 h-20 mx-auto rounded-full overflow-hidden bg-surface mb-2">
                    {person.profile_path ? (
                      <Image
                        src={`https://image.tmdb.org/t/p/w342${person.profile_path}`}
                        alt={person.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-600 text-xs">
                        {person.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <p className="text-xs font-medium text-white line-clamp-1">
                    {person.name}
                  </p>
                  <p className="text-[11px] text-gray-500 line-clamp-1">
                    {person.character}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommendations */}
        {recommendations.length > 0 && (
          <div className="mt-12">
            <MediaRow title="✨ Recommended For You" items={recommendations} />
          </div>
        )}

        {/* Similar */}
        {similar.length > 0 && (
          <div className="mt-12">
            <MediaRow title="Similar Shows" items={similar} />
          </div>
        )}
      </div>

      {/* Trailer Modal */}
      {showTrailer && trailerKey && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setShowTrailer(false)}
        >
          <div
            className="relative w-full max-w-4xl aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowTrailer(false)}
              className="absolute -top-10 right-0 text-white hover:text-accent transition-colors"
            >
              <X className="w-7 h-7" />
            </button>
            <iframe
              src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
              className="w-full h-full rounded-lg"
              allow="autoplay; fullscreen"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
}
