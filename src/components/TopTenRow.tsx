"use client";

import Link from "next/link";
import Image from "next/image";
import { POSTER_W500 } from "@/lib/constants";
import type { MediaItem } from "@/types";

interface TopTenRowProps {
  title: string;
  items: MediaItem[];
  type: "movie" | "tv";
}

export default function TopTenRow({ title, items, type }: TopTenRowProps) {
  const top10 = items.slice(0, 10);
  if (!top10.length) return null;

  return (
    <div className="mb-10">
      <div className="flex items-center justify-between mb-4 px-4 sm:px-6">
        <h2 className="text-lg sm:text-xl font-bold text-[var(--foreground)]">{title}</h2>
      </div>

      <div className="flex gap-0 overflow-x-auto scrollbar-hide pl-4 sm:pl-6">
        {top10.map((item, i) => {
          const title = item.title || item.name || "Untitled";
          const href = `/${type === "movie" ? "movies" : "tv"}/${item.id}`;

          return (
            <Link
              key={`${item.id}-${i}`}
              href={href}
              className="relative shrink-0 flex items-end group gpu-accel"
              style={{ marginRight: "-24px" }}
            >
              {/* Rank number */}
              <span
                className="relative z-10 font-black text-[80px] sm:text-[120px] md:text-[150px] leading-none select-none -mr-6 sm:-mr-8 md:-mr-10 transition-all duration-300 group-hover:scale-110"
                style={{
                  WebkitTextStroke: "3px rgba(229, 9, 20, 0.4)",
                  WebkitTextFillColor: "transparent",
                  filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.5))",
                }}
              >
                {i + 1}
              </span>

              {/* Poster */}
              <div className="relative w-[100px] sm:w-[130px] md:w-[150px] aspect-[2/3] rounded-lg overflow-hidden shadow-2xl group-hover:scale-105 transition-transform duration-300 glow-ring">
                {item.poster_path ? (
                  <Image
                    src={`${POSTER_W500}${item.poster_path}`}
                    alt={title}
                    fill
                    className="object-cover"
                    sizes="150px"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full bg-surface flex items-center justify-center text-gray-600 text-xs">
                    No Poster
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
