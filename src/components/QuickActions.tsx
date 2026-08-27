"use client";

import {
  ThumbsUp,
  Download,
  Maximize2,
  Plus,
  Share2,
  MoreHorizontal,
  Flag,
  Link,
  Copy,
  X,
} from "lucide-react";
import { useState } from "react";

interface QuickActionsProps {
  title?: string;
  onTheater?: () => void;
  onShare?: () => void;
}

export default function QuickActions({ title, onTheater, onShare }: QuickActionsProps) {
  const [showMore, setShowMore] = useState(false);
  const [rated, setRated] = useState<"up" | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass rounded-xl px-4 py-3 mt-3">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-green-400 text-xs">✦</span>
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
            Quick Actions
          </span>
        </div>
        <span className="text-[10px] text-gray-600">
          Manage playback, sharing & reports
        </span>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
        {/* Rate */}
        <button
          onClick={() => setRated(rated === "up" ? null : "up")}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all shrink-0 ${
            rated
              ? "bg-accent/20 text-accent border border-accent/30"
              : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/5"
          }`}
        >
          <ThumbsUp className={`w-4 h-4 ${rated ? "fill-accent" : ""}`} />
          {rated ? "Rated!" : "Rate"}
        </button>

        {/* Download */}
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 text-sm font-medium transition-all border border-white/5 shrink-0">
          <Download className="w-4 h-4" />
          Download
        </button>

        {/* Theater */}
        <button
          onClick={onTheater}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 text-sm font-medium transition-all border border-white/5 shrink-0"
        >
          <Maximize2 className="w-4 h-4" />
          Theater
        </button>

        {/* Add to list */}
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 text-sm font-medium transition-all border border-white/5 shrink-0">
          <Plus className="w-4 h-4" />
          Add
        </button>

        {/* Share */}
        <button
          onClick={onShare}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 text-sm font-medium transition-all border border-white/5 shrink-0"
        >
          <Share2 className="w-4 h-4" />
          Share
        </button>

        {/* More */}
        <div className="relative shrink-0">
          <button
            onClick={() => setShowMore(!showMore)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 text-sm font-medium transition-all border border-white/5"
          >
            <MoreHorizontal className="w-4 h-4" />
            More
          </button>

          {showMore && (
            <div className="absolute top-full right-0 mt-2 glass rounded-xl py-2 min-w-[180px] z-50 shadow-xl shadow-black/50 animate-fade-in-up">
              <button
                onClick={handleCopyLink}
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 w-full transition-colors"
              >
                {copied ? (
                  <Copy className="w-4 h-4 text-green-400" />
                ) : (
                  <Link className="w-4 h-4" />
                )}
                {copied ? "Copied!" : "Copy Link"}
              </button>
              <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 w-full transition-colors">
                <Flag className="w-4 h-4" />
                Report
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
