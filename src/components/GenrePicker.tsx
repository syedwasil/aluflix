"use client";

import Link from "next/link";

interface GenrePickerProps {
  genres: { id: number; name: string }[];
  selectedId?: number;
  basePath: string; // e.g. "/genre" or "/movies"
}

export default function GenrePicker({
  genres,
  selectedId,
  basePath,
}: GenrePickerProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {genres.map((genre) => {
        const isActive = genre.id === selectedId;
        const href =
          basePath === "/genre" ? `${basePath}/${genre.id}` : `${basePath}?genre=${genre.id}`;
        return (
          <Link
            key={genre.id}
            href={href}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
              isActive
                ? "bg-accent text-white"
                : "bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white"
            }`}
          >
            {genre.name}
          </Link>
        );
      })}
    </div>
  );
}
