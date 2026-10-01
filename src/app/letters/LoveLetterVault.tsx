"use client";

import { useState, useEffect } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import {
  getCustomLetters,
  addCustomLetter,
  removeCustomLetter,
  type CustomLetter,
} from "@/lib/storage";
import {
  Mail,
  Lock,
  Unlock,
  X,
  Trash2,
  Plus,
  Moon,
  Heart,
  Send,
} from "lucide-react";

interface VaultLetter {
  id: string;
  title: string;
  from: string;
  emoji: string;
  /** YYYY-MM-DD — opens on/after this date; "" = always open */
  unlockDate: string;
  body: string[];
}

// Pre-sealed letters — written by Bebe for Alina 💕
const SEALED_LETTERS: VaultLetter[] = [
  {
    id: "first",
    title: "Open Me First",
    from: "Your Bebe 🤍",
    emoji: "💌",
    unlockDate: "",
    body: [
      "My dearest Alina,",
      "If you're reading this, then welcome to your very own little corner of the internet. I built this for you — every pixel, every heart, every movie on here.",
      "You are my favorite notification, my favorite person, and my favorite reason to smile. I hope this site makes your days a little brighter, just like you make mine.",
      "Love always, your Bebe 🤍",
    ],
  },
  {
    id: "anniversary",
    title: "For Our Anniversary",
    from: "Your Bebe 💍",
    emoji: "💍",
    unlockDate: "2026-02-16",
    body: [
      "Happy anniversary, my love 💕",
      "Another trip around the sun, and I'd choose you in every single one. Feb 16 isn't just a date — it's the day the universe decided I'd be the luckiest person alive.",
      "Here's to a hundred more anniversaries, a thousand more movie nights, and a million more 'I love yous' whispered before sleep.",
      "Forever yours 🤍",
    ],
  },
  {
    id: "birthday",
    title: "On Your Birthday",
    from: "Your Bebe 🎂",
    emoji: "🎂",
    unlockDate: "2026-11-20",
    body: [
      "Happy birthday, beautiful 🎉",
      "Today the world celebrates the day it got you — and I get to celebrate you every single day.",
      "I hope this year brings you everything your heart desires, and if it doesn't, I'll build it for you myself.",
      "Love you endlessly 🤍",
    ],
  },
  {
    id: "longday",
    title: "Open After a Long Day",
    from: "Your Bebe 🌙",
    emoji: "🌸",
    unlockDate: "",
    body: [
      "Hey you...",
      "I know some days are heavy. But remember: you've survived 100% of your worst days, and I'm here for every next one.",
      "Put on your coziest blanket, pick any movie on this site, and let me worry about the rest. You've earned your rest 🤍",
    ],
  },
  {
    id: "firstmet",
    title: "When I First Saw You",
    from: "Your Bebe 💗",
    emoji: "💗",
    unlockDate: "",
    body: [
      "I still remember the first time I saw you.",
      "Something in my chest went 'oh — there she is.' And every day since, the world has been a little more colorful, a little more worth waking up for.",
      "Thank you for being you, Alina 🤍",
    ],
  },
  {
    id: "future",
    title: "Open in 2027",
    from: "Your Bebe ⏳",
    emoji: "⏳",
    unlockDate: "2027-01-01",
    body: [
      "Hello from the past you!",
      "If everything went well, we're still us — still watching movies together, still laughing at the same dumb jokes.",
      "If things are hard right now: hold my hand, we'll get through it. We always do 🤍",
    ],
  },
  {
    id: "missing",
    title: "When You Miss Me",
    from: "Your Bebe 📡",
    emoji: "🥰",
    unlockDate: "",
    body: [
      "Come here. *hugs tight*",
      "Distance means nothing when someone means everything. I'm only ever a message away — and my heart is always in the same place: with you.",
      "Count the seconds until we're together again 🤍",
    ],
  },
  {
    id: "sleepless",
    title: "For Sleepless Nights",
    from: "Your Bebe 🌙",
    emoji: "🌙",
    unlockDate: "",
    body: [
      "Can't sleep? Come here, you.",
      "Close your eyes. Imagine we're on a couch, rain tapping the window, a movie playing neither of us is watching because we're too busy being near each other.",
      "Sleep well, my love. I'll see you in your dreams 🤍",
    ],
  },
];

function isUnlocked(dateStr: string): boolean {
  if (!dateStr) return true;
  const today = new Date().toISOString().slice(0, 10);
  return today >= dateStr;
}

function daysUntil(dateStr: string): number {
  const target = new Date(dateStr + "T00:00:00");
  const now = new Date();
  return Math.ceil(
    (target.getTime() - new Date(now.toDateString()).getTime()) /
      (1000 * 60 * 60 * 24)
  );
}

export default function LoveLetterVault() {
  const { theme, toggleTheme } = useTheme();
  const [openId, setOpenId] = useState<string | null>(null);
  const [customLetters, setCustomLetters] = useState<CustomLetter[]>([]);
  const [composing, setComposing] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newBody, setNewBody] = useState("");
  const [newDate, setNewDate] = useState("");

  useEffect(() => {
    setCustomLetters(getCustomLetters());
  }, []);

  if (theme !== "pink") {
    return (
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-20 text-center">
        <div className="glass rounded-2xl p-10 max-w-md mx-auto border border-pink-500/15">
          <Moon className="w-10 h-10 text-pink-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">
            The Vault is Pink-only 🌸
          </h1>
          <p className="text-sm text-[var(--muted)] mb-6">
            Love letters live in the pink theme. Switch to open the vault!
          </p>
          <button
            onClick={toggleTheme}
            className="px-6 py-2.5 rounded-full bg-pink-500 text-white font-semibold hover:bg-pink-600 transition-colors"
          >
            🌸 Switch to Pink Theme
          </button>
        </div>
      </div>
    );
  }

  const allLetters: (VaultLetter | (CustomLetter & { from: string; emoji: string; body: string[] }))[] =
    [
      ...SEALED_LETTERS,
      ...customLetters.map((l) => ({
        ...l,
        from: "Your Bebe 🤍",
        emoji: "✍️",
        body: l.body.split("\n").filter(Boolean),
      })),
    ];

  const openLetter = allLetters.find((l) => l.id === openId) ?? null;

  const handleSaveLetter = () => {
    if (!newTitle.trim() || !newBody.trim()) return;
    addCustomLetter({
      title: newTitle.trim(),
      body: newBody.trim(),
      unlockDate: newDate,
    });
    setCustomLetters(getCustomLetters());
    setNewTitle("");
    setNewBody("");
    setNewDate("");
    setComposing(false);
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-black mb-2">
          Love Letter Vault <span className="text-pink-400">💌</span>
        </h1>
        <p className="text-sm text-pink-300/60 max-w-md mx-auto">
          Sealed with love — some open right away, others unlock on very
          special dates 🤍
        </p>
      </div>

      {/* Letters grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-10">
        {allLetters.map((letter) => {
          const unlocked = isUnlocked(letter.unlockDate);
          const waitDays = unlocked ? 0 : daysUntil(letter.unlockDate);
          const isOpen = openId === letter.id;

          return (
            <button
              key={letter.id}
              onClick={() => unlocked && setOpenId(isOpen ? null : letter.id)}
              className={`group relative rounded-2xl p-5 text-left transition-all duration-300 ${
                unlocked
                  ? "bg-gradient-to-br from-pink-500/15 to-purple-500/10 border border-pink-500/25 hover:border-pink-400/60 hover:scale-[1.03] hover:shadow-lg hover:shadow-pink-500/15 cursor-pointer"
                  : "bg-[var(--surface)] border border-[var(--border)] opacity-70 cursor-not-allowed"
              }`}
            >
              {/* Wax seal / emoji */}
              <div
                className={`text-3xl mb-3 select-none transition-transform duration-300 ${
                  unlocked
                    ? "group-hover:scale-110 group-hover:-rotate-6"
                    : "grayscale"
                }`}
              >
                {unlocked ? letter.emoji : "🔒"}
              </div>

              <h3 className="text-sm font-bold text-[var(--foreground)] line-clamp-2 mb-1">
                {letter.title}
              </h3>

              {unlocked ? (
                <span className="inline-flex items-center gap-1 text-[11px] text-pink-400 font-medium">
                  <Unlock className="w-3 h-3" /> Tap to open
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[11px] text-[var(--muted)]">
                  <Lock className="w-3 h-3" /> Unlocks in {waitDays} day
                  {waitDays !== 1 ? "s" : ""}
                </span>
              )}

              {/* Delete for custom letters */}
              {letter.from === "Your Bebe 🤍" && "createdAt" in letter && (
                <span
                  role="button"
                  tabIndex={0}
                  onClick={(e) => {
                    e.stopPropagation();
                    removeCustomLetter(letter.id);
                    setCustomLetters(getCustomLetters());
                  }}
                  className="absolute top-3 right-3 p-1.5 rounded-full text-pink-400/40 hover:text-pink-300 hover:bg-pink-500/10 opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Compose new letter */}
      {!composing ? (
        <div className="text-center">
          <button
            onClick={() => setComposing(true)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--surface)] border border-pink-500/25 text-sm font-semibold text-pink-300 hover:bg-pink-500/10 transition-colors"
          >
            <Plus className="w-4 h-4" /> Write a new letter
          </button>
        </div>
      ) : (
        <div className="max-w-xl mx-auto glass rounded-2xl p-6 border border-pink-500/20 animate-fade-in-up">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-[var(--foreground)] flex items-center gap-2">
              <Mail className="w-4 h-4 text-pink-400" /> Write a letter 💌
            </h3>
            <button
              onClick={() => setComposing(false)}
              className="p-1.5 rounded-full text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Title — e.g. Open on our 1 year 🥰"
            className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm text-[var(--foreground)] placeholder-[var(--muted)] outline-none focus:border-pink-500/50 mb-3"
          />
          <textarea
            value={newBody}
            onChange={(e) => setNewBody(e.target.value)}
            placeholder="Write from your heart..."
            rows={5}
            className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm text-[var(--foreground)] placeholder-[var(--muted)] outline-none focus:border-pink-500/50 resize-none mb-3"
          />
          <div className="flex items-center gap-3 mb-4">
            <label className="text-xs text-[var(--muted)]">
              Lock until date (optional):
            </label>
            <input
              type="date"
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              className="bg-[var(--surface)] border border-[var(--border)] rounded-lg px-3 py-1.5 text-xs text-[var(--foreground)] outline-none focus:border-pink-500/50"
            />
          </div>
          <button
            onClick={handleSaveLetter}
            disabled={!newTitle.trim() || !newBody.trim()}
            className="w-full flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 text-white text-sm font-bold hover:from-pink-600 hover:to-purple-600 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" /> Seal & Save Letter
          </button>
        </div>
      )}

      {/* Reading modal */}
      {openLetter && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setOpenId(null)}
        >
          <div
            className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-3xl bg-gradient-to-b from-[#1a0f16] to-[#12080e] border border-pink-500/30 p-8 shadow-2xl shadow-pink-500/20 animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpenId(null)}
              className="absolute top-4 right-4 p-2 rounded-full text-pink-400/60 hover:text-pink-300 hover:bg-pink-500/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Decorations */}
            <div className="text-4xl mb-4 select-none">{openLetter.emoji}</div>

            <h2 className="text-2xl font-black text-pink-200 mb-1">
              {openLetter.title}
            </h2>
            <p className="text-sm text-pink-400/60 italic mb-6">
              — {openLetter.from}
            </p>

            <div className="space-y-4">
              {openLetter.body.map((para, i) => (
                <p
                  key={i}
                  className="text-[15px] leading-relaxed text-pink-100/85"
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-8 pt-5 border-t border-pink-500/15 flex items-center justify-center gap-2 text-pink-400/50 text-xs">
              <Heart className="w-3.5 h-3.5 fill-pink-400 text-pink-400 animate-pulse" />
              Sealed with love
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
