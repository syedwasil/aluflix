"use client";

import Link from "next/link";
import { memo } from "react";
import Image from "next/image";
import { Star, Bookmark, BookmarkCheck, Heart } from "lucide-react";
import { POSTER_W500 } from "@/lib/constants";
import { useMyList } from "@/contexts/Providers";
import { useTheme } from "@/contexts/ThemeContext";
import type { MediaItem } from "@/types";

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
    mediaType === "person" ? "#" : `/${mediaType === "movie" ? "movies" : "tv"}/${item.id}`;

  if (mediaType === "person") return null;

  return (
    <div className="group relative shrink-0 w-[130px] sm:w-[150px] md:w-[175px] lg:w-[190px]">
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

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
            <p className="text-xs text-gray-300 line-clamp-3">{item.overview}</p>
          </div>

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
