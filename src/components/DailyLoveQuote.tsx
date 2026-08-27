"use client";

import { useState } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { Heart, RefreshCw } from "lucide-react";

const LOVE_QUOTES = [
  { text: "You're my favorite notification 💕", author: "Your Bebe" },
  { text: "Every love story is beautiful, but ours is my favorite 🤍", author: "Forever yours" },
  { text: "Home is wherever you are 🏠💕", author: "With all my heart" },
  { text: "You make my heart smile every single day 🥰", author: "Your person" },
  { text: "Together is my favorite place to be 💗", author: "Always & forever" },
  { text: "I love you more than yesterday, less than tomorrow 💖", author: "Edmond Rostand" },
  { text: "You're the plot twist I never saw coming but always needed 📖", author: "Your Bebe" },
  { text: "In a world full of temporary things, you are a perpetual feeling 💕", author: "With love" },
  { text: "I didn't choose you. My heart did. 💗", author: "Yours truly" },
  { text: "You're my today and all of my tomorrows 🤍", author: "Leo Christopher" },
  { text: "Every moment with you is a treasure I hold dear 💎", author: "Your Bebe" },
  { text: "You're the missing piece I never knew I needed 🧩", author: "Complete" },
  { text: "My heart found its home in you 🏡💕", author: "Forever" },
  { text: "You're not my number one, you're my only one 💖", author: "Always yours" },
  { text: "Falling in love with you was the easiest thing I've ever done 🌸", author: "Your Bebe" },
  { text: "You're the smile I never want to lose 😊", author: "With all my heart" },
  { text: "I love doing life with you, babe 🤍", author: "Your Bebe" },
  { text: "You're my favorite adventure and my safest place 🗺️", author: "Together" },
  { text: "Time stops when I'm with you ⏱️💕", author: "In love" },
  { text: "You're the reason I believe in love 💗", author: "Your Bebe" },
];

function getDailyQuote() {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) /
      (1000 * 60 * 60 * 24)
  );
  return LOVE_QUOTES[dayOfYear % LOVE_QUOTES.length];
}

export default function DailyLoveQuote() {
  const { theme } = useTheme();
  const [quote] = useState(() => getDailyQuote());
  const [extraQuote, setExtraQuote] = useState<string | null>(null);

  if (theme !== "pink") return null;

  const pickRandom = () => {
    const random = LOVE_QUOTES[Math.floor(Math.random() * LOVE_QUOTES.length)];
    setExtraQuote(random.text);
  };

  return (
    <div className="px-4 sm:px-6 mb-8">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-500/8 via-pink-500/10 to-purple-500/8 border border-pink-500/15 p-5 sm:p-6">
        {/* Decorations */}
        <div className="absolute top-3 right-5 text-2xl opacity-15 select-none animate-float">🌹</div>
        <div className="absolute bottom-3 left-5 text-lg opacity-10 select-none animate-float" style={{ animationDelay: "2s" }}>💌</div>

        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400" />
              <span className="text-[10px] font-bold text-pink-400/60 uppercase tracking-widest">
                Daily Love Note
              </span>
            </div>
            <button
              onClick={pickRandom}
              className="flex items-center gap-1 px-2 py-1 rounded-full text-[10px] text-pink-400/40 hover:text-pink-300 hover:bg-pink-500/10 transition-all"
            >
              <RefreshCw className="w-3 h-3" />
              Another
            </button>
          </div>

          {/* Quote */}
          <p className="text-lg sm:text-xl font-medium text-pink-200/90 italic leading-relaxed mb-2">
            &ldquo;{extraQuote || quote.text}&rdquo;
          </p>
          <p className="text-xs text-pink-400/40">
            — {quote.author} 🤍
          </p>

          {/* Hearts row */}
          <div className="flex items-center gap-1 mt-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Heart
                key={i}
                className="w-3 h-3 text-pink-400/20 fill-pink-400/20"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
