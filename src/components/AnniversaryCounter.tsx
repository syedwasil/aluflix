"use client";

import { useState, useEffect } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { Heart, Calendar } from "lucide-react";

function getAnniversaryData() {
  const now = new Date();
  const anniversary = new Date(now.getFullYear(), 1, 16); // Feb 16

  // If this year's anniversary hasn't happened yet, use last year's
  if (now < anniversary) {
    anniversary.setFullYear(anniversary.getFullYear() - 1);
  }

  const diffMs = now.getTime() - anniversary.getTime();
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

  // Days until next anniversary
  const nextAnniversary = new Date(now.getFullYear(), 1, 16);
  if (now > nextAnniversary) {
    nextAnniversary.setFullYear(nextAnniversary.getFullYear() + 1);
  }
  const daysUntil = Math.ceil(
    (nextAnniversary.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
  );

  return { days, hours, minutes, daysUntil };
}

export default function AnniversaryCounter() {
  const { theme } = useTheme();
  const [data, setData] = useState(() => getAnniversaryData());
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setData(getAnniversaryData());
    }, 60000); // update every minute
    return () => clearInterval(timer);
  }, []);

  if (theme !== "pink") return null;

  return (
    <div className="px-4 sm:px-6 mb-8">
      <div
        className="relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-300"
        onClick={() => setExpanded(!expanded)}
      >
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-pink-500/10 border border-pink-500/15 rounded-2xl" />

        {/* Floating hearts decoration */}
        <div className="absolute top-2 right-4 text-lg opacity-20 animate-float">💕</div>
        <div className="absolute bottom-2 left-4 text-sm opacity-15 animate-float" style={{ animationDelay: "1s" }}>🤍</div>

        <div className="relative z-10 p-5 sm:p-6">
          {/* Header */}
          <div className="flex items-center gap-2 mb-3">
            <div className="p-1.5 rounded-full bg-pink-500/15">
              <Heart className="w-4 h-4 text-pink-400 fill-pink-400" />
            </div>
            <span className="text-xs font-bold text-pink-300 uppercase tracking-wider">
              Our Love Story
            </span>
            <Calendar className="w-3 h-3 text-pink-400/50 ml-1" />
            <span className="text-[11px] text-pink-400/50">Feb 16</span>
          </div>

          {/* Counter */}
          <div className="flex items-baseline gap-3 sm:gap-4 mb-2">
            <div className="flex items-baseline gap-1">
              <span className="text-3xl sm:text-4xl font-black text-pink-300 tabular-nums">
                {data.days}
              </span>
              <span className="text-sm text-pink-400/60 font-medium">days</span>
            </div>
            <div className="hidden sm:flex items-baseline gap-1">
              <span className="text-lg font-bold text-pink-400/70 tabular-nums">
                {data.hours}
              </span>
              <span className="text-xs text-pink-400/40">hrs</span>
            </div>
            <div className="hidden sm:flex items-baseline gap-1">
              <span className="text-lg font-bold text-pink-400/70 tabular-nums">
                {data.minutes}
              </span>
              <span className="text-xs text-pink-400/40">min</span>
            </div>
          </div>

          <p className="text-sm text-pink-300/70">
            and counting... 🤍
          </p>

          {/* Expanded section */}
          {expanded && (
            <div className="mt-4 pt-4 border-t border-pink-500/15 animate-fade-in-up">
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 rounded-xl bg-pink-500/5">
                  <p className="text-2xl font-black text-pink-300">{data.days}</p>
                  <p className="text-[11px] text-pink-400/50">Days Together</p>
                </div>
                <div className="text-center p-3 rounded-xl bg-pink-500/5">
                  <p className="text-2xl font-black text-pink-300">{data.daysUntil}</p>
                  <p className="text-[11px] text-pink-400/50">Days Until Anniversary</p>
                </div>
              </div>
              <p className="text-center text-[11px] text-pink-400/40 mt-3 italic">
                &ldquo;I love you more today than yesterday, and tomorrow I&apos;ll love you even more 🤍&rdquo;
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
