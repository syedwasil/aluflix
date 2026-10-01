"use client";

import Link from "next/link";
import { Film, Tv, Heart, ExternalLink, Dices, MailOpen } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

export default function Footer() {
  const { theme } = useTheme();
  return (
    <footer className="mt-20 border-t border-[var(--border)]">
      {/* Gradient glow at top */}
      <div className="h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className="text-lg font-black mb-3">
              <span className="text-accent">ALU</span>FLIX
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              Stream movies and TV shows for free. No sign-up required.
            </p>
          </div>

          {/* Browse */}
          <div>
            <h4 className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider mb-3">
              Browse
            </h4>
            <div className="space-y-2">
              <Link href="/movies" className="flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">
                <Film className="w-3.5 h-3.5" /> Movies
              </Link>
              <Link href="/tv" className="flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">
                <Tv className="w-3.5 h-3.5" /> TV Shows
              </Link>
              <Link href="/collections" className="flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">
                <Film className="w-3.5 h-3.5" /> Collections
              </Link>
              <Link href="/my-list" className="flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">
                <Heart className="w-3.5 h-3.5" /> My List
              </Link>
              {theme === "pink" && (
                <>
                  <Link href="/date-night" className="flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">
                    <Dices className="w-3.5 h-3.5" /> Date Night
                  </Link>
                  <Link href="/letters" className="flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">
                    <MailOpen className="w-3.5 h-3.5" /> Love Letters
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Genres */}
          <div>
            <h4 className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider mb-3">
              Genres
            </h4>
            <div className="space-y-2">
              {["Action", "Comedy", "Horror", "Sci-Fi"].map((g) => (
                <Link
                  key={g}
                  href={`/genre/${g === "Action" ? 28 : g === "Comedy" ? 35 : g === "Horror" ? 27 : 878}`}
                  className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors block"
                >
                  {g}
                </Link>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider mb-3">
              Info
            </h4>
            <div className="space-y-2">
              <p className="text-sm text-[var(--muted)]">Free streaming</p>
              <p className="text-sm text-[var(--muted)]">No account needed</p>
              <a
                href="https://www.themoviedb.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
              >
                TMDB <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center gap-3 pt-8 border-t border-[var(--border)]">
          <p className="text-xs italic text-[var(--muted)]">
            &ldquo;Every love story is beautiful, but ours is my favorite 🤍&rdquo;
          </p>
          <div className="flex items-center gap-4">
            <p className="text-xs text-[var(--muted)]">
              © {new Date().getFullYear()} Alu Flix
            </p>
            <span className="text-[var(--border)]">·</span>
            <span className="text-xs text-[var(--muted)]">Built with Next.js</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
