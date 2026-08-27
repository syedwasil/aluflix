"use client";

import { useState, useEffect } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { Heart, X } from "lucide-react";

const LOVE_NOTES = [
  { text: "You're the best thing that ever happened to me 🤍", emoji: "💕" },
  { text: "Every moment with you is my favorite moment 🥰", emoji: "💗" },
  { text: "You make my heart skip a beat every time 💓", emoji: "💖" },
  { text: "I'm so lucky to have you in my life 🍀", emoji: "💘" },
  { text: "You're my sunshine on a cloudy day ☀️", emoji: "🌷" },
  { text: "My favorite notification is your name 💬", emoji: "💌" },
  { text: "Home is wherever you are 🏠", emoji: "💕" },
  { text: "You're the reason I smile every day 😊", emoji: "✨" },
  { text: "I fall in love with you more every day 💕", emoji: "🤍" },
  { text: "You're my person, always and forever 💗", emoji: "💍" },
  { text: "Together is my favorite place to be 🤗", emoji: "💕" },
  { text: "You make everything better just by being you 🌸", emoji: "💖" },
  { text: "I love doing life with you 🤍", emoji: "💗" },
  { text: "You're my today and all of my tomorrows 📅", emoji: "💕" },
  { text: "Every love song makes me think of you 🎵", emoji: "🎶" },
  { text: "You had me at hello 💕", emoji: "🥰" },
  { text: "My heart is wherever you are 💓", emoji: "🤍" },
  { text: "You're the plot twist I never saw coming 📖", emoji: "✨" },
  { text: "I choose you, today and every day 💗", emoji: "💕" },
  { text: "You're my favorite adventure 🗺️", emoji: "💖" },
];

export default function LoveNotes() {
  const { theme } = useTheme();
  const [note, setNote] = useState(() =>
    LOVE_NOTES[Math.floor(Math.random() * LOVE_NOTES.length)]
  );
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (theme !== "pink") return;

    // Show a random note every 45-90 seconds
    const showNote = () => {
      if (dismissed) return;
      setNote(LOVE_NOTES[Math.floor(Math.random() * LOVE_NOTES.length)]);
      setVisible(true);
      // Auto-hide after 8 seconds
      setTimeout(() => setVisible(false), 8000);
    };

    // Initial show after 15 seconds
    const initialTimer = setTimeout(showNote, 15000);

    // Recurring show
    const interval = setInterval(showNote, 45000 + Math.random() * 45000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [theme, dismissed]);

  if (theme !== "pink" || !visible || dismissed) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-xs animate-fade-in-up">
      <div className="relative glass rounded-2xl p-4 shadow-xl shadow-pink-500/10 border border-pink-500/20">
        {/* Close button */}
        <button
          onClick={() => {
            setVisible(false);
            setDismissed(true);
          }}
          className="absolute top-2 right-2 p-1 rounded-full text-pink-400/40 hover:text-pink-300 hover:bg-pink-500/10 transition-all"
        >
          <X className="w-3 h-3" />
        </button>

        {/* Heart icon */}
        <div className="flex items-center gap-2 mb-2">
          <Heart className="w-4 h-4 text-pink-400 fill-pink-400 animate-pulse" />
          <span className="text-[10px] font-bold text-pink-400/60 uppercase tracking-wider">
            Love Note
          </span>
        </div>

        {/* Note content */}
        <p className="text-sm text-pink-200/90 leading-relaxed pr-4">
          {note.text}
        </p>

        {/* Emoji */}
        <div className="absolute -top-2 -left-2 text-xl opacity-80 select-none animate-float">
          {note.emoji}
        </div>
      </div>
    </div>
  );
}
