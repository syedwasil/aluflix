"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Star, Play } from "lucide-react";
import { POSTER_W500, BACKDROP_ORIGINAL } from "@/lib/constants";
import { useMyList } from "@/contexts/Providers";
import type { CuratedCollection } from "@/lib/collections";

interface Props {
  collection: Record<string, unknown>;
  curated: CuratedCollection | null;
}

interface Part {
  id: number;
  title?: string;
  name?: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date?: string;
  overview?: string;
  vote_average?: number;
}

export default function CollectionDetailClient({ collection, curated }: Props) {
  const { toggleMyList, isInMyList } = useMyList();
  const name = (collection.name as string) || "Collection";
  const overview = (collection.overview as string) || "";
  const backdrop = (collection.backdrop_path as string) || null;
  const parts = (collection.parts as Part[]) || [];

  return (
    <div className="min-h-screen bg-[#050505]">
      {/* Backdrop hero */}
      <div className="relative h-[40vh] sm:h-[50vh] overflow-hidden">
        {backdrop ? (
          <Image
            src={`${BACKDROP_ORIGINAL}${backdrop}`}
            alt={name}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        ) : curated ? (
          <div className={`absolute inset-0 bg-gradient-to-br ${curated.gradient}`} />
        ) : (
          <div className="absolute inset-0 bg-surface" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent" />

        <div className="absolute inset-0 flex items-end">
          <div className="max-w-[1400px] mx-auto w-full px-4 sm:px-6 pb-8">
            <Link
              href="/collections"
              className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" /> All Collections
            </Link>
            {curated && <span className="text-3xl mb-2 block">{curated.emoji}</span>}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2">
              {name}
            </h1>
            <p className="text-sm text-gray-400 max-w-2xl line-clamp-3">
              {overview}
            </p>
            <p className="text-xs text-gray-600 mt-2">
              {parts.length} {parts.length === 1 ? "movie" : "movies"}
            </p>
          </div>
        </div>
      </div>

      {/* Movie grid */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8">
        {parts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 stagger-children">
            {parts.map((part) => {
              const title = part.title || part.name || "Untitled";
              const year = part.release_date
                ? new Date(part.release_date).getFullYear()
                : "";
              const rating = part.vote_average?.toFixed(1) ?? "N/A";

              return (
                <div key={part.id} className="group">
                  <Link href={`/movies/${part.id}`}>
                    <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-surface card-hover gpu-accel">
                      {part.poster_path ? (
                        <Image
                          src={`${POSTER_W500}${part.poster_path}`}
                          alt={title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 20vw"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-600 text-xs">
                          No Poster
                        </div>
                      )}

                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                        {part.overview && (
                          <p className="text-[11px] text-gray-300 line-clamp-3 mb-2">
                            {part.overview}
                          </p>
                        )}
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/watch/${part.id}`}
                            className="flex items-center gap-1 bg-white text-black px-3 py-1 rounded text-[11px] font-bold hover:bg-gray-200 transition-colors"
                          >
                            <Play className="w-3 h-3 fill-black" /> Watch
                          </Link>
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              toggleMyList({
                                id: part.id,
                                title: part.title || part.name,
                                poster_path: part.poster_path,
                                backdrop_path: part.backdrop_path,
                                overview: part.overview || "",
                                vote_average: part.vote_average || 0,
                                vote_count: 0,
                                genre_ids: [],
                                release_date: part.release_date,
                                media_type: "movie",
                                popularity: 0,
                              });
                            }}
                            className={`px-3 py-1 rounded text-[11px] font-bold transition-colors ${
                              isInMyList(part.id)
                                ? "bg-accent text-white"
                                : "bg-white/20 text-white hover:bg-white/30"
                            }`}
                          >
                            {isInMyList(part.id) ? "✓ List" : "+ List"}
                          </button>
                        </div>
                      </div>

                      {/* Rating */}
                      <div className="absolute top-2 left-2 flex items-center gap-1 bg-black/70 backdrop-blur-sm rounded px-1.5 py-0.5">
                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                        <span className="text-[11px] font-semibold text-white">
                          {rating}
                        </span>
                      </div>
                    </div>
                  </Link>

                  <div className="mt-2 px-0.5">
                    <h3 className="text-sm font-medium text-gray-200 line-clamp-1">
                      {title}
                    </h3>
                    {year && <p className="text-xs text-muted mt-0.5">{year}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20 text-muted">
            No movies found in this collection.
          </div>
        )}
      </div>
    </div>
  );
}
