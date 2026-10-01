"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { Bell, BellOff, Check, Tv } from "lucide-react";
import {
  getFollowedShows,
  markShowNotified,
  type FollowedShow,
} from "@/lib/storage";
import { TMDB_BASE_URL, TMDB_API_KEY, POSTER_W342 } from "@/lib/constants";
import Image from "next/image";

interface NewEpisode {
  show: FollowedShow;
  episodeName: string;
  episodeNumber: number;
  seasonNumber: number;
  airDate: string;
}

const CHECK_KEY = "aluflix_alerts_checked_at";
const CHECK_INTERVAL_MS = 30 * 60 * 1000; // re-check every 30 min

export default function EpisodeAlerts() {
  const [alerts, setAlerts] = useState<NewEpisode[]>([]);
  const [open, setOpen] = useState(false);
  const [checking, setChecking] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const ranRef = useRef(false);

  const checkForEpisodes = useCallback(async () => {
    const followed = getFollowedShows();
    if (!followed.length) {
      setAlerts([]);
      return;
    }
    setChecking(true);
    try {
      const found: NewEpisode[] = [];
      // Check in batches of 5 to avoid hammering the API
      for (let i = 0; i < followed.length; i += 5) {
        const batch = followed.slice(i, i + 5);
        const results = await Promise.all(
          batch.map(async (f) => {
            try {
              const res = await fetch(
                `${TMDB_BASE_URL}/tv/${f.id}?api_key=${TMDB_API_KEY}`
              );
              if (!res.ok) return null;
              const data = await res.json();
              const lastAir: string = data.last_air_date ?? "";
              if (!lastAir) return null;
              // New episode if aired after the last one we notified about
              if (f.notifiedAirDate && lastAir <= f.notifiedAirDate)
                return null;
              // If never notified and episode is older than 7 days, treat as
              // already-seen baseline (set baseline without alerting)
              if (!f.notifiedAirDate) {
                const ageDays =
                  (Date.now() - new Date(lastAir).getTime()) /
                  (1000 * 60 * 60 * 24);
                if (ageDays > 7) {
                  markShowNotified(f.id, lastAir);
                  return null;
                }
              }
              // Find episode details from the right season
              const seasons: {
                season_number: number;
                episode_count: number;
              }[] = data.seasons ?? [];
              const latest = [...seasons].sort(
                (a, b) => b.season_number - a.season_number
              )[0];
              let epName = "New episode";
              let epNum = 0;
              let seasonNum = latest?.season_number ?? 1;
              try {
                const epRes = await fetch(
                  `${TMDB_BASE_URL}/tv/${f.id}/season/${seasonNum}?api_key=${TMDB_API_KEY}`
                );
                if (epRes.ok) {
                  const epData = await epRes.json();
                  const eps: {
                    episode_number: number;
                    name: string;
                    air_date: string;
                  }[] = epData.episodes ?? [];
                  const aired = eps.filter(
                    (e) => e.air_date && e.air_date <= lastAir
                  );
                  const lastEp = aired[aired.length - 1];
                  if (lastEp) {
                    epName = lastEp.name;
                    epNum = lastEp.episode_number;
                  }
                }
              } catch {
                // keep fallbacks
              }
              return {
                show: f,
                episodeName: epName,
                episodeNumber: epNum,
                seasonNumber: seasonNum,
                airDate: lastAir,
              } satisfies NewEpisode;
            } catch {
              return null;
            }
          })
        );
        found.push(...(results.filter(Boolean) as NewEpisode[]));
      }
      setAlerts(found);
      localStorage.setItem(CHECK_KEY, String(Date.now()));
    } finally {
      setChecking(false);
    }
  }, []);

  // Check on mount (once), then on an interval
  useEffect(() => {
    if (ranRef.current) return;
    ranRef.current = true;
    checkForEpisodes();
    const interval = setInterval(checkForEpisodes, CHECK_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [checkForEpisodes]);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const markAllSeen = () => {
    alerts.forEach((a) => markShowNotified(a.show.id, a.airDate));
    setAlerts([]);
    setOpen(false);
  };

  const hasAlerts = alerts.length > 0;

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="relative p-2 rounded-lg text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface)] transition-all"
        title={
          hasAlerts
            ? `${alerts.length} new episode${alerts.length > 1 ? "s" : ""}`
            : "Episode alerts"
        }
      >
        {hasAlerts ? (
          <Bell className="w-[18px] h-[18px] text-accent animate-pulse" />
        ) : (
          <BellOff className="w-[18px] h-[18px]" />
        )}
        {hasAlerts && (
          <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-accent text-white text-[10px] font-black flex items-center justify-center shadow-lg shadow-accent/40">
            {alerts.length}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-80 glass rounded-xl border border-[var(--border)] shadow-2xl shadow-black/50 z-50 animate-fade-in-up overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
            <span className="text-xs font-bold text-[var(--foreground)] uppercase tracking-wider flex items-center gap-1.5">
              <Tv className="w-3.5 h-3.5 text-accent" /> New Episodes
            </span>
            {hasAlerts && (
              <button
                onClick={markAllSeen}
                className="text-[10px] text-accent hover:text-accent-hover font-semibold flex items-center gap-1"
              >
                <Check className="w-3 h-3" /> Mark all seen
              </button>
            )}
          </div>

          {checking && !hasAlerts && (
            <div className="px-4 py-6 text-center text-xs text-[var(--muted)]">
              Checking for new episodes...
            </div>
          )}

          {!checking && !hasAlerts && (
            <div className="px-4 py-6 text-center">
              <p className="text-xs text-[var(--muted)] mb-1">
                No new episodes right now
              </p>
              <p className="text-[11px] text-[var(--muted)]/60">
                Follow shows on their pages to get alerts here 🔔
              </p>
            </div>
          )}

          {hasAlerts && (
            <div className="max-h-80 overflow-y-auto">
              {alerts.map((a) => (
                <Link
                  key={a.show.id}
                  href={`/tv/${a.show.id}`}
                  onClick={() => {
                    markShowNotified(a.show.id, a.airDate);
                    setAlerts((prev) =>
                      prev.filter((x) => x.show.id !== a.show.id)
                    );
                    setOpen(false);
                  }}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-[var(--surface)] transition-colors border-b border-[var(--border)]/50 last:border-0"
                >
                  <div className="relative w-10 h-14 rounded overflow-hidden shrink-0 bg-[var(--surface)]">
                    {a.show.posterPath ? (
                      <Image
                        src={`${POSTER_W342}${a.show.posterPath}`}
                        alt={a.show.name}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Tv className="w-4 h-4 text-[var(--muted)]" />
                      </div>
                    )}
                    <span className="absolute top-0 right-0 w-2 h-2 bg-accent rounded-full shadow" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[var(--foreground)] line-clamp-1">
                      {a.show.name}
                    </p>
                    <p className="text-[11px] text-[var(--muted)] line-clamp-1">
                      S{a.seasonNumber}E{a.episodeNumber} · {a.episodeName}
                    </p>
                    <p className="text-[10px] text-accent/70">{a.airDate}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
