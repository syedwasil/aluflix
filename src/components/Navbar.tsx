"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Menu,
  X,
  Film,
  Tv,
  Sparkles,
  Heart,
  Popcorn,
  LayoutGrid,
  Dices,
  MailOpen,
} from "lucide-react";
import { useAnimeMode } from "@/contexts/Providers";
import { useTheme } from "@/contexts/ThemeContext";
import EpisodeAlerts from "@/components/EpisodeAlerts";

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { animeMode, toggleAnimeMode } = useAnimeMode();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();
  const searchRef = useRef<HTMLInputElement>(null);

  // Track scroll for navbar opacity
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchFocused(false);
      searchRef.current?.blur();
    }
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchFocused(false);
        searchRef.current?.blur();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[var(--background)]/95 backdrop-blur-xl border-b border-[var(--border)] shadow-xl shadow-black/30"
          : "bg-gradient-to-b from-[var(--background)]/80 to-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="relative">
            <Popcorn className="w-7 h-7 text-accent transition-transform group-hover:scale-110" />
            <div className="absolute -inset-1 bg-accent/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <span className="text-xl font-black tracking-tight">
            <span className="text-accent">ALU</span>
            <span className="text-[var(--foreground)]/90">FLIX</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1 text-sm font-medium">
          {[
            { href: "/movies", icon: Film, label: "Movies" },
            { href: "/tv", icon: Tv, label: "TV Shows" },
            { href: "/collections", icon: LayoutGrid, label: "Collections" },
            { href: "/my-list", icon: Heart, label: "My List" },
            // Pink-theme-only love features
            ...(theme === "pink"
              ? [
                  { href: "/date-night", icon: Dices, label: "Date Night" },
                  { href: "/letters", icon: MailOpen, label: "Letters" },
                ]
              : []),
          ].map(({ href, icon: Icon, label }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-1.5 text-[var(--muted)] hover:text-[var(--foreground)] px-3 py-1.5 rounded-lg hover:bg-[var(--surface)] transition-all"
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* Episode Alerts */}
          <EpisodeAlerts />

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all bg-[var(--surface)] text-[var(--muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)] border border-[var(--border)]"
            title={theme === "dark" ? "Switch to Pink Theme" : "Switch to Dark Theme"}
          >
            {theme === "dark" ? "🌸" : "🌙"}
            <span className="hidden sm:inline">{theme === "dark" ? "Pink" : "Dark"}</span>
          </button>

          {/* Anime Mode */}
          <button
            onClick={toggleAnimeMode}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
              animeMode
                ? "bg-accent text-white shadow-lg shadow-accent/30 pulse-glow"
                : "bg-[var(--surface)] text-[var(--muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)] border border-[var(--border)]"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Anime</span>
          </button>

          {/* Search */}
          <form onSubmit={handleSearch} className="relative">
            <div
              className={`flex items-center rounded-full transition-all duration-300 border ${
                searchFocused
                  ? "bg-[var(--surface-hover)] w-52 sm:w-72 border-[var(--accent)]/30 shadow-lg shadow-black/10"
                  : "bg-[var(--surface)] w-40 sm:w-52 border-[var(--border)] hover:border-[var(--accent)]/20"
              }`}
            >
              <Search className="w-4 h-4 ml-3 text-[var(--muted)] shrink-0" />
              <input
                ref={searchRef}
                type="text"
                placeholder="Search movies, TV..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
                className="w-full bg-transparent text-sm text-[var(--foreground)] placeholder-[var(--muted)] px-2.5 py-2 outline-none"
              />
            </div>
          </form>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[var(--muted)] hover:text-[var(--foreground)] p-2 rounded-lg hover:bg-[var(--surface)] transition-all"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass border-t border-[var(--border)] px-4 py-4 space-y-1 animate-fade-in-up">
          {[
            { href: "/movies", icon: Film, label: "Movies" },
            { href: "/tv", icon: Tv, label: "TV Shows" },
            { href: "/collections", icon: LayoutGrid, label: "Collections" },
            { href: "/my-list", icon: Heart, label: "My List" },
            ...(theme === "pink"
              ? [
                  { href: "/date-night", icon: Dices, label: "Date Night Roulette" },
                  { href: "/letters", icon: MailOpen, label: "Love Letter Vault" },
                ]
              : []),
          ].map(({ href, icon: Icon, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 text-[var(--muted)] hover:text-[var(--foreground)] py-3 px-3 rounded-lg hover:bg-[var(--surface)] transition-all"
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
