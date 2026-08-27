"use client";

import { Bookmark, BookmarkCheck } from "lucide-react";
import { useMyList } from "@/contexts/Providers";
import type { MediaItem } from "@/types";

interface AddToListButtonProps {
  item: MediaItem;
  size?: "sm" | "md" | "lg";
}

export default function AddToListButton({ item, size = "md" }: AddToListButtonProps) {
  const { toggleMyList, isInMyList } = useMyList();
  const inList = isInMyList(item.id);

  const sizes = {
    sm: "px-3 py-1.5 text-xs gap-1.5",
    md: "px-4 py-2 text-sm gap-2",
    lg: "px-6 py-3 text-base gap-2",
  };

  const iconSizes = {
    sm: "w-3.5 h-3.5",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  };

  return (
    <button
      onClick={() => toggleMyList(item)}
      className={`flex items-center rounded-lg font-semibold transition-all ${
        sizes[size]
      } ${
        inList
          ? "bg-accent/20 text-accent border border-accent/30 hover:bg-accent/30"
          : "bg-white/10 text-white border border-white/10 hover:bg-white/20"
      }`}
    >
      {inList ? (
        <BookmarkCheck className={iconSizes[size]} />
      ) : (
        <Bookmark className={iconSizes[size]} />
      )}
      {inList ? "In My List" : "Add to List"}
    </button>
  );
}
