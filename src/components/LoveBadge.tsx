"use client";

import { useTheme } from "@/contexts/ThemeContext";
import { Heart } from "lucide-react";

export default function LoveBadge() {
  const { theme } = useTheme();

  return (
    <div className={`flex items-center justify-center gap-2 py-4 transition-all ${
      theme === "pink" ? "opacity-100" : "opacity-60"
    }`}>
      <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all ${
        theme === "pink"
          ? "bg-gradient-to-r from-pink-500/10 to-purple-500/10 text-pink-300 border border-pink-500/20"
          : "bg-white/5 text-gray-500 border border-white/5"
      }`}>
        <span>Made with</span>
        <Heart className={`w-3 h-3 fill-current ${theme === "pink" ? "text-pink-400 animate-pulse" : "text-red-500"}`} />
        <span>for</span>
        <span className={`font-bold ${theme === "pink" ? "text-pink-300" : "text-white"}`}>Alina</span>
        {theme === "pink" && <span>🤍</span>}
      </div>
    </div>
  );
}
