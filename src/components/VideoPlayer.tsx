"use client";

import { useState, useCallback, useEffect } from "react";
import {
  AlertCircle,
  RefreshCw,
  Monitor,
  Tv,
  Film,
  Wifi,
  Radio,
  Loader2,
  Shield,
  Zap,
  Star,
  Globe,
  Play,
} from "lucide-react";

interface VideoSource {
  id: string;
  name: string;
  note: string;
  icon: "monitor" | "tv" | "film" | "wifi" | "radio" | "zap" | "star" | "globe";
  color: string;
  badge?: string;
  url: (tmdbId: number, isTv: boolean, s?: number, e?: number) => string;
}

// Servers that detect sandbox and break — no sandbox for these
const NO_SANDBOX = new Set(["videasy", "vidlink", "vidfast", "2embed", "autoembed"]);

const SOURCES: VideoSource[] = [
  {
    id: "strigil",
    name: "Strigil",
    note: "Ad-Free · 4K HDR",
    icon: "star",
    color: "#facc15",
    badge: "DEFAULT",
    url: (tmdbId, isTv, s, e) =>
      isTv && s && e
        ? `https://cinesrc.st/embed/tv/${tmdbId}?season=${s}&episode=${e}`
        : `https://cinesrc.st/embed/movie/${tmdbId}`,
  },
  {
    id: "videasy",
    name: "VidEasy",
    note: "4K · Multi-source",
    icon: "zap",
    color: "#22c55e",
    url: (tmdbId, isTv, s, e) =>
      isTv && s && e
        ? `https://player.videasy.net/tv/${tmdbId}/${s}/${e}?nextEpisode=true&episodeSelector=true`
        : `https://player.videasy.net/movie/${tmdbId}`,
  },
  {
    id: "vidcore",
    name: "VidCore",
    note: "Reliable · HD",
    icon: "monitor",
    color: "#3b82f6",
    url: (tmdbId, isTv, s, e) =>
      isTv && s && e
        ? `https://vidcore.org/embed/tv/${tmdbId}/${s}/${e}`
        : `https://vidcore.org/embed/movie/${tmdbId}`,
  },
  {
    id: "vidlink",
    name: "VidLink",
    note: "Quality streams",
    icon: "tv",
    color: "#a855f7",
    url: (tmdbId, isTv, s, e) =>
      isTv && s && e
        ? `https://vidlink.pro/tv/${tmdbId}/${s}/${e}?title=true&poster=true&autoplay=true&nextbutton=true`
        : `https://vidlink.pro/movie/${tmdbId}?title=true&poster=true&autoplay=true`,
  },
  {
    id: "vidsrc",
    name: "VidSrc",
    note: "Fast loading",
    icon: "film",
    color: "#ef4444",
    url: (tmdbId, isTv, s, e) =>
      isTv && s && e
        ? `https://vidsrc-embed.ru/embed/tv?tmdb=${tmdbId}&season=${s}&episode=${e}&autoplay=1`
        : `https://vidsrc-embed.ru/embed/movie?tmdb=${tmdbId}&autoplay=1`,
  },
  {
    id: "2embed",
    name: "2Embed",
    note: "Backup server",
    icon: "wifi",
    color: "#f59e0b",
    url: (tmdbId, isTv, s, e) =>
      isTv && s && e
        ? `https://www.2embed.cc/embed/tmdb/tv/${tmdbId}?season=${s}&episode=${e}`
        : `https://www.2embed.cc/embed/tmdb/${tmdbId}`,
  },
  {
    id: "vidfast",
    name: "VidFast",
    note: "Fast server",
    icon: "radio",
    color: "#06b6d4",
    url: (tmdbId, isTv, s, e) =>
      isTv && s && e
        ? `https://vidfast.pro/tv/${tmdbId}/${s}/${e}?autoPlay=true`
        : `https://vidfast.pro/movie/${tmdbId}?autoPlay=true`,
  },
  {
    id: "autoembed",
    name: "AutoEmbed",
    note: "Multi-source",
    icon: "globe",
    color: "#8b5cf6",
    url: (tmdbId, isTv, s, e) =>
      isTv && s && e
        ? `https://autoembed.co/tv/tmdb/${tmdbId}/${s}/${e}`
        : `https://autoembed.co/movie/tmdb/${tmdbId}`,
  },
];

const ICON_MAP = {
  monitor: Monitor,
  tv: Tv,
  film: Film,
  wifi: Wifi,
  radio: Radio,
  zap: Zap,
  star: Star,
  globe: Globe,
};

interface VideoPlayerProps {
  tmdbId: number;
  isTvShow?: boolean;
  season?: number;
  episode?: number;
}

export default function VideoPlayer({
  tmdbId,
  isTvShow = false,
  season,
  episode,
}: VideoPlayerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedSources, setFailedSources] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);
  const [iframeKey, setIframeKey] = useState(0);
  const [adBlocked, setAdBlocked] = useState(true);

  const source = SOURCES[activeIndex];
  const src = source.url(tmdbId, isTvShow, season, episode);
  const useSandbox = !NO_SANDBOX.has(source.id);

  // Block popup ads via window.open override
  useEffect(() => {
    if (!adBlocked) return;
    const origOpen = window.open;
    window.open = function (url?: string | URL, target?: string): Window | null {
      if (target === "_blank") return null;
      return origOpen.call(window, url, target);
    };
    return () => {
      window.open = origOpen;
    };
  }, [adBlocked]);

  const handleLoad = useCallback(() => setIsLoading(false), []);

  const handleError = useCallback(() => {
    setIsLoading(false);
    setFailedSources((prev) => {
      const next = new Set(prev);
      next.add(SOURCES[activeIndex].id);
      return next;
    });
  }, [activeIndex]);

  const switchSource = (index: number) => {
    setActiveIndex(index);
    setIsLoading(true);
  };

  const retryAll = () => {
    setFailedSources(new Set());
    setActiveIndex(0);
    setIsLoading(true);
    setIframeKey((k) => k + 1);
  };

  const nextServer = () => {
    // Find next non-failed server
    let next = (activeIndex + 1) % SOURCES.length;
    let attempts = 0;
    while (failedSources.has(SOURCES[next].id) && attempts < SOURCES.length) {
      next = (next + 1) % SOURCES.length;
      attempts++;
    }
    switchSource(next);
  };

  return (
    <div className="relative w-full bg-black rounded-xl overflow-hidden shadow-2xl">
      {/* Server bar */}
      <div className="flex items-center gap-1 px-3 py-2 bg-[#0a0a0a] border-b border-white/5 overflow-x-auto scrollbar-hide">
        <span className="text-[10px] text-gray-600 mr-1 shrink-0 font-bold uppercase tracking-widest">
          Servers
        </span>
        {SOURCES.map((s, i) => {
          const Icon = ICON_MAP[s.icon];
          const isActive = i === activeIndex;
          const isFailed = failedSources.has(s.id);
          return (
            <button
              key={s.id}
              onClick={() => switchSource(i)}
              disabled={isFailed && !isActive}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all shrink-0 ${
                isActive
                  ? "text-white"
                  : isFailed
                    ? "bg-white/5 text-gray-700 line-through cursor-not-allowed"
                    : "text-gray-400 hover:text-gray-200 hover:bg-white/5"
              }`}
              style={isActive ? { backgroundColor: s.color + "dd" } : undefined}
            >
              <Icon className="w-3 h-3" />
              <span className="hidden sm:inline">{s.name}</span>
            </button>
          );
        })}

        <div className="flex items-center gap-1.5 ml-auto shrink-0">
          <button
            onClick={() => setAdBlocked(!adBlocked)}
            className={`flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium transition-all ${
              adBlocked ? "text-green-400" : "text-gray-600"
            }`}
          >
            <Shield className="w-3 h-3" />
            {adBlocked ? "Blocked" : "Ads"}
          </button>
          <button
            onClick={retryAll}
            className="p-1 rounded text-gray-500 hover:text-white hover:bg-white/10 transition-colors"
            title="Refresh all servers"
          >
            <RefreshCw className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Player */}
      <div className="relative aspect-video bg-black">
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10 bg-black">
            <div className="relative">
              <Loader2 className="w-10 h-10 animate-spin text-gray-700" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Play className="w-4 h-4 text-gray-500 ml-0.5" />
              </div>
            </div>
            <p className="text-xs text-gray-600 mt-3 font-medium tracking-wide">
              Loading {source.name}...
            </p>
          </div>
        )}

        <iframe
          key={`${source.id}-${tmdbId}-${season}-${episode}-${iframeKey}`}
          src={src}
          className="absolute inset-0 w-full h-full border-0"
          allowFullScreen
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media; gyroscope; accelerometer"
          referrerPolicy="no-referrer"
          sandbox={
            useSandbox
              ? "allow-scripts allow-same-origin allow-presentation"
              : undefined
          }
          title={`Player — ${source.name}`}
          onLoad={handleLoad}
          onError={handleError}
          loading="eager"
        />

        {/* All servers failed */}
        {failedSources.size >= SOURCES.length && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/95 z-40">
            <AlertCircle className="w-10 h-10 text-red-500 mb-2" />
            <p className="text-sm text-gray-300 font-medium">
              All servers are offline
            </p>
            <p className="text-xs text-gray-600 mt-1">
              Try again later or check your connection
            </p>
            <button
              onClick={retryAll}
              className="flex items-center gap-2 px-5 py-2 bg-accent text-white rounded-lg text-xs font-semibold mt-4 hover:bg-accent-hover transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Retry All Servers
            </button>
          </div>
        )}
      </div>

      {/* Not playing banner */}
      {!isLoading && failedSources.size < SOURCES.length && (
        <div className="flex items-center gap-2 px-4 py-2 bg-[#0a0a0a] border-t border-white/5">
          <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/80 animate-pulse" />
          <span className="text-[11px] text-gray-500">
            Not playing?{" "}
            <button
              onClick={nextServer}
              className="text-yellow-400/90 font-semibold hover:text-yellow-300 transition-colors"
            >
              Switch server
            </button>
          </span>
        </div>
      )}
    </div>
  );
}
