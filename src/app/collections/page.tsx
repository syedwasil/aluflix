"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { CURATED_COLLECTIONS, COLLECTION_CATEGORIES } from "@/lib/collections";
import { useTheme } from "@/contexts/ThemeContext";

export default function CollectionsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    activeCategory === "All"
      ? CURATED_COLLECTIONS
      : CURATED_COLLECTIONS.filter((c) => c.category === activeCategory);

  const { theme } = useTheme();

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 max-w-[1400px] mx-auto page-enter">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-black text-[var(--foreground)] mb-2">
          🎬 Collections {theme === "pink" && <Heart className="inline w-6 h-6 text-pink-400 fill-pink-400 ml-2" />}
        </h1>
        <p className="text-[var(--muted)] text-sm">
          Browse curated movie franchises and series {theme === "pink" && "💕"}
        </p>
      </div>

      {/* Category filter */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide mb-8 pb-2">
        {COLLECTION_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
              activeCategory === cat
                ? "bg-accent text-white shadow-lg shadow-accent/30"
                : "bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-hover)] border border-[var(--border)]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 stagger-children">
        {filtered.map((col) => (
          <Link
            key={col.id}
            href={`/collections/${col.id}`}
            className="group relative rounded-xl overflow-hidden aspect-[4/3] card-hover gpu-accel"
          >
            {/* Gradient bg */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${col.gradient} opacity-80 group-hover:opacity-100 transition-opacity`}
            />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-black/70 to-transparent">
              <span className="text-3xl mb-2">{col.emoji}</span>
              <h3 className="text-sm sm:text-base font-bold text-white leading-tight">
                {col.name}
              </h3>
              <p className="text-[11px] text-white/60 mt-0.5 line-clamp-1">
                {col.tagline}
              </p>
              <span className="text-[10px] text-white/40 mt-1 font-medium uppercase tracking-wider">
                {col.category}
              </span>
            </div>

            {/* Hover glow */}
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-xl group-hover:ring-white/20 transition-all" />
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-muted">
          No collections in this category yet.
        </div>
      )}
    </div>
  );
}
