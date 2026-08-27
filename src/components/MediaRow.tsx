"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import MediaCard from "./MediaCard";
import type { MediaItem } from "@/types";

interface MediaRowProps {
  title: string;
  items: MediaItem[];
  href?: string;
}

export default function MediaRow({ title, items, href }: MediaRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = useCallback(() => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    const el = scrollRef.current;
    if (el) {
      el.addEventListener("scroll", updateScrollButtons, { passive: true });
      window.addEventListener("resize", updateScrollButtons);
      return () => {
        el.removeEventListener("scroll", updateScrollButtons);
        window.removeEventListener("resize", updateScrollButtons);
      };
    }
  }, [items, updateScrollButtons]);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  if (!items.length) return null;

  return (
    <div className="row-container relative mb-10">
      {/* Title */}
      <div className="flex items-center justify-between mb-3 px-4 sm:px-6">
        <h2 className="text-lg sm:text-xl font-bold text-[var(--foreground)] tracking-tight">
          {title}
        </h2>
        {href && (
          <a
            href={href}
            className="text-sm text-accent/80 hover:text-accent transition-colors font-medium link-underline"
          >
            View All
          </a>
        )}
      </div>

      {/* Scroll container */}
      <div className="relative group/row">
        {/* Left arrow */}
        {canScrollLeft && (
          <button
            onClick={() => scroll("left")}
            className="row-scroll-btn absolute left-0 top-0 bottom-0 w-10 sm:w-14 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-transparent z-20 flex items-center justify-center transition-opacity"
          >
            <ChevronLeft className="w-6 h-6 text-white/80 hover:text-white transition-colors" />
          </button>
        )}

        {/* Cards */}
        <div
          ref={scrollRef}
          className="flex gap-2 sm:gap-3 overflow-x-auto scrollbar-hide px-4 sm:px-6 pb-2"
        >
          {items.map((item, i) => (
            <MediaCard key={`${item.id}-${i}`} item={item} priority={i < 4} />
          ))}
        </div>

        {/* Right arrow */}
        {canScrollRight && (
          <button
            onClick={() => scroll("right")}
            className="row-scroll-btn absolute right-0 top-0 bottom-0 w-10 sm:w-14 bg-gradient-to-l from-[#050505] via-[#050505]/80 to-transparent z-20 flex items-center justify-center transition-opacity"
          >
            <ChevronRight className="w-6 h-6 text-white/80 hover:text-white transition-colors" />
          </button>
        )}
      </div>
    </div>
  );
}
