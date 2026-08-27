"use client";

import { useMyList } from "@/contexts/Providers";
import { useTheme } from "@/contexts/ThemeContext";
import MediaCard from "@/components/MediaCard";
import { Heart, Trash2, Sparkles } from "lucide-react";

export default function MyListClient() {
  const { myList } = useMyList();
  const { theme } = useTheme();

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8 page-enter">
      <div className="flex items-center gap-3 mb-6">
        <Heart className={`w-6 h-6 ${theme === "pink" ? "text-pink-400 fill-pink-400" : "text-accent"}`} />
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)]">
          My List
          {theme === "pink" && <span className="ml-2 text-pink-400">♥</span>}
        </h1>
        <span className="text-sm text-[var(--muted)]">
          ({myList.length} {myList.length === 1 ? "title" : "titles"})
        </span>
      </div>

      {theme === "pink" && myList.length > 0 && (
        <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-pink-500/8 to-purple-500/8 border border-pink-500/15">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-pink-400" />
            <p className="text-sm text-pink-300">
              Your favorites are safe here 🤍 Watch them together sometime!
            </p>
          </div>
        </div>
      )}

      {myList.length === 0 ? (
        <div className="text-center py-20">
          <Heart className={`w-12 h-12 mx-auto mb-4 ${theme === "pink" ? "text-pink-500/30" : "text-gray-700"}`} />
          <p className="text-[var(--muted)] text-lg">Your list is empty</p>
          <p className="text-[var(--muted)] text-sm mt-1 opacity-60">
            {theme === "pink"
              ? "Find something to watch together! 💕"
              : "Browse movies and TV shows, then tap the bookmark icon to add them here"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 stagger-children">
          {myList.map((item, i) => (
            <MediaCard key={`${item.id}-${i}`} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
